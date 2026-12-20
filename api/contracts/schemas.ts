import { toJsonSchema } from '@valibot/to-json-schema'
import { loadVendor } from 'hono-openapi'
import * as v from 'valibot'

loadVendor('valibot', {
  toJSONSchema: (schema, options) =>
    toJsonSchema(schema as v.GenericSchema, options),
})

export const emptyQuery = v.strictObject({})
export const emptyJson = v.strictObject({})

export const counterResponse = v.object({
  count: v.number(),
})

export const stateResponse = v.object({
  status: v.string(),
})
