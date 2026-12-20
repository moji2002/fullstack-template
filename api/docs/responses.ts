import { resolver } from 'hono-openapi'
import { errorBodySchema } from '../../shared/messages.js'

export const validationErrorResponse = () => ({
  description: 'Validation failed',
  content: {
    'application/json': { schema: resolver(errorBodySchema) },
  },
})
