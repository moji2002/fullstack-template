import type { Context } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { validationHook } from '../middleware/validation.js'
import { emptyQuery } from '../contracts/schemas.js'
import { validationErrorResponse } from '../docs/responses.js'

export const healthDocs = describeRoute({
  summary: 'Check API health',
  responses: {
    200: {
      description: 'API is healthy',
    },
    400: validationErrorResponse(),
  },
})

export const healthQueryValidator = validator(
  'query',
  emptyQuery,
  validationHook,
)

export const healthHandler = (c: Context) => c.body(null, 200)
