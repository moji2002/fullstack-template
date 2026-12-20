import { swaggerUI } from '@hono/swagger-ui'
import { honoRateLimit } from '@universal-rate-limit/hono'
import { bodyLimit } from 'hono/body-limit'
import { cors } from 'hono/cors'
import { secureHeaders } from 'hono/secure-headers'
import { Hono } from 'hono'
import { openAPIRouteHandler } from 'hono-openapi'
import { errorBody } from '../shared/messages.js'
import type { Store } from './infrastructure/db/store.js'
import { appConfig } from './config.js'
import { CounterHub } from './services/counter.js'
import { errorHandler } from './middleware/errors.js'
import { mutationSecurity } from './middleware/mutation-security.js'
import { requestLogger } from './middleware/request-logger.js'
import { openApiOptions } from './docs/openapi.js'
import {
  createCounterHandler,
  createResetCounterHandler,
  counterDocs,
  counterJsonValidator,
  counterQueryValidator,
  resetCounterDocs,
} from './routes/counter.js'
import {
  createEventsHandler,
  eventsDocs,
  eventsQueryValidator,
} from './routes/events.js'
import {
  healthDocs,
  healthHandler,
  healthQueryValidator,
} from './routes/health.js'
import {
  createStateHandler,
  stateDocs,
  stateQueryValidator,
} from './routes/state.js'

export const createApp = (store: Store) => {
  const counter = new CounterHub(store)
  const api = new Hono()
    .onError(errorHandler)
    .notFound((c) => c.json(errorBody('routeNotFound'), 404))
    .use(requestLogger)
    .use(secureHeaders())
    .use(
      '/api/*',
      cors({
        origin: appConfig.allowedOrigin,
        allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowHeaders: ['Content-Type', 'X-Request-ID'],
        exposeHeaders: ['X-Request-ID'],
        maxAge: 600,
      }),
    )
    .use('/api/*', mutationSecurity(appConfig.allowedOrigin))
    .use(
      '/api/*',
      honoRateLimit({
        algorithm: {
          type: 'sliding-window',
          windowMs: appConfig.rateLimitWindowMs,
        },
        limit: appConfig.rateLimitMax,
        message: errorBody('rateLimitExceeded'),
        statusCode: 429,
      }),
    )
    .use(
      '/api/*',
      bodyLimit({
        maxSize: 64 * 1024,
        onError: (c) => c.json(errorBody('requestTooLarge'), 413),
      }),
    )
    .get(
      '/api/events',
      eventsDocs,
      eventsQueryValidator,
      createEventsHandler(counter),
    )
    .post(
      '/api/counter/increment',
      counterDocs,
      counterQueryValidator,
      counterJsonValidator,
      createCounterHandler(counter),
    )
    .post(
      '/api/counter/reset',
      resetCounterDocs,
      counterQueryValidator,
      counterJsonValidator,
      createResetCounterHandler(counter),
    )
    .get('/api/health', healthDocs, healthQueryValidator, healthHandler)
    .get(
      '/api/state',
      stateDocs,
      stateQueryValidator,
      createStateHandler(store),
    )

  return api
    .get('/api/openapi.json', openAPIRouteHandler(api, openApiOptions))
    .get('/api/docs', swaggerUI({ url: '/api/openapi.json' }))
}

export type AppType = ReturnType<typeof createApp>
