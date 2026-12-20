import * as v from 'valibot'

export const errorBodySchema = v.strictObject({
  message: v.string(),
  error: v.string(),
})
export type ErrorBody = v.InferOutput<typeof errorBodySchema>

export const errors = {
  validationFailed: {
    message: 'The request is invalid.',
    code: 'validation_failed',
  },
  untrustedOrigin: {
    message: 'The request origin is invalid.',
    code: 'untrusted_origin',
  },
  jsonContentTypeRequired: {
    message: 'The request must use JSON.',
    code: 'json_content_type_required',
  },
  requestTooLarge: {
    message: 'The request is too large.',
    code: 'request_too_large',
  },
  rateLimitExceeded: {
    message: 'Too many requests.',
    code: 'rate_limit_exceeded',
  },
  routeNotFound: {
    message: 'Route not found.',
    code: 'route_not_found',
  },
  requestFailed: {
    message: 'The request could not be completed.',
    code: 'request_failed',
  },
  internalError: {
    message: 'Internal server error.',
    code: 'internal_error',
  },
} as const

export type ErrorKey = keyof typeof errors

export const errorBody = (key: ErrorKey): ErrorBody => ({
  message: errors[key].message,
  error: errors[key].code,
})
