import { randomUUID } from 'node:crypto'
import type { MiddlewareHandler } from 'hono'
import { logger } from '../infrastructure/logger.js'

export const requestLogger: MiddlewareHandler = async (c, next) => {
  const requestId = randomUUID()
  const startedAt = performance.now()
  c.header('x-request-id', requestId)

  try {
    await next()
    logger.info(
      {
        requestId,
        method: c.req.method,
        path: c.req.path,
        status: c.res.status,
        durationMs: Math.round(performance.now() - startedAt),
      },
      'HTTP request',
    )
  } catch (error) {
    logger.error(
      {
        requestId,
        method: c.req.method,
        path: c.req.path,
        err: error,
      },
      'HTTP request failed',
    )
    throw error
  }
}
