import type { Hook } from '@hono/standard-validator'
import type { Env } from 'hono'
import { errorBody } from '../../shared/messages.js'

export const validationHook: Hook<unknown, Env, string> = (result, c) => {
  if (!result.success) {
    return c.json(errorBody('validationFailed'), 400)
  }
}
