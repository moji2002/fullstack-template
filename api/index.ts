import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { errorBody } from '../shared/messages.js'
import { createApp } from './app.js'
import { appConfig } from './config.js'
import { Store } from './infrastructure/db/store.js'
import { logger } from './infrastructure/logger.js'

const store = new Store(appConfig.databasePath)
const app = createApp(store)
const frontendRoot = resolve('dist/frontend')
const frontendIndex = resolve(frontendRoot, 'index.html')
const isApiPath = (path: string) => path === '/api' || path.startsWith('/api/')

if (existsSync(frontendIndex)) {
  const indexHtml = readFileSync(frontendIndex, 'utf8')
  const serveFrontend = serveStatic({ root: frontendRoot })
  app.use('*', async (c, next) => {
    if (isApiPath(c.req.path)) return next()
    return serveFrontend(c, next)
  })
  app.get('*', (c) => {
    if (isApiPath(c.req.path)) {
      return c.json(errorBody('routeNotFound'), 404)
    }
    return c.html(indexHtml)
  })
}

serve(
  { fetch: app.fetch, port: appConfig.port, hostname: appConfig.host },
  (info) => {
    logger.info({ address: info.address, port: info.port }, 'API listening')
  },
)
