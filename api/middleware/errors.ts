import type { ErrorHandler } from 'hono'
import { HTTPException } from 'hono/http-exception'
import { errorBody, type ErrorKey } from '../../shared/messages.js'
import { AppError } from '../domain/errors.js'
import { logger } from '../infrastructure/logger.js'

export const errorHandler: ErrorHandler = (error, c) => {
  if (error instanceof AppError) {
    return c.json(errorBody(error.key), error.status)
  }
  if (error instanceof HTTPException) {
    const key: ErrorKey =
      error.status === 404
        ? 'routeNotFound'
        : error.status === 413
          ? 'requestTooLarge'
          : error.status === 400
            ? 'validationFailed'
            : 'requestFailed'
    return c.json(errorBody(key), error.status)
  }
  logger.error({ err: error }, 'Unhandled request error')
  return c.json(errorBody('internalError'), 500)
}
