import { eq } from 'drizzle-orm'
import type { Context } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { appState } from '../infrastructure/db/schema.js'
import type { Store } from '../infrastructure/db/store.js'
import { validationHook } from '../middleware/validation.js'
import { emptyQuery, stateResponse } from '../contracts/schemas.js'
import { validationErrorResponse } from '../docs/responses.js'

export const stateDocs = describeRoute({
  summary: 'Get application state',
  responses: {
    200: {
      description: 'Current application state',
      content: {
        'application/json': { schema: resolver(stateResponse) },
      },
    },
    400: validationErrorResponse(),
  },
})

export const stateQueryValidator = validator(
  'query',
  emptyQuery,
  validationHook,
)

export const createStateHandler = (store: Store) => (c: Context) => {
  const state = store.orm
    .select({ status: appState.status })
    .from(appState)
    .where(eq(appState.id, 1))
    .get()
  return c.json({ status: state?.status ?? 'ready' })
}
