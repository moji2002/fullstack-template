import type { MiddlewareHandler } from 'hono'
import { ensure } from '../domain/errors.js'

const safeMethods = new Set(['GET', 'HEAD', 'OPTIONS'])

export const mutationSecurity =
  (origin: string): MiddlewareHandler =>
  async (c, next) => {
    if (!safeMethods.has(c.req.method)) {
      ensure(c.req.header('origin') === origin, 'untrustedOrigin', 403)
      const contentType = c.req
        .header('content-type')
        ?.split(';', 1)[0]
        .trim()
        .toLowerCase()
      ensure(contentType === 'application/json', 'jsonContentTypeRequired')
    }
    await next()
  }
