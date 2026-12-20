import type { Context } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { CounterHub } from '../services/counter.js'
import { validationHook } from '../middleware/validation.js'
import { counterResponse, emptyJson, emptyQuery } from '../contracts/schemas.js'
import { validationErrorResponse } from '../docs/responses.js'

export const counterDocs = describeRoute({
  summary: 'Increment the shared counter',
  responses: {
    200: {
      description: 'Updated counter value',
      content: {
        'application/json': { schema: resolver(counterResponse) },
      },
    },
    400: validationErrorResponse(),
  },
})

export const resetCounterDocs = describeRoute({
  summary: 'Reset the shared counter',
  responses: {
    200: {
      description: 'Reset counter value',
      content: {
        'application/json': { schema: resolver(counterResponse) },
      },
    },
    400: validationErrorResponse(),
  },
})

export const counterQueryValidator = validator(
  'query',
  emptyQuery,
  validationHook,
)

export const counterJsonValidator = validator('json', emptyJson, validationHook)

export const createCounterHandler = (counter: CounterHub) => (c: Context) => {
  const count = counter.increment()
  return c.json({ count })
}

export const createResetCounterHandler =
  (counter: CounterHub) => (c: Context) => {
    const count = counter.reset()
    return c.json({ count })
  }
