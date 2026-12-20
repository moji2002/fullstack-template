import { errors, type ErrorKey } from '../../shared/messages.js'

export class AppError extends Error {
  readonly code: string

  constructor(
    public readonly status: 400 | 401 | 403 | 404 | 409 | 413 | 429 | 500 | 503,
    public readonly key: ErrorKey,
    options?: ErrorOptions,
  ) {
    super(errors[key].message, options)
    this.code = errors[key].code
  }
}

export function ensure(
  condition: unknown,
  key: ErrorKey,
  status: AppError['status'] = 400,
): asserts condition {
  if (!condition) throw new AppError(status, key)
}
