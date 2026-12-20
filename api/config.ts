const positiveInteger = (
  value: string | undefined,
  fallback: number,
): number => {
  const parsed = Number(value ?? fallback)
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error('Rate limit values must be positive integers.')
  }
  return parsed
}

export const appConfig = {
  allowedOrigin: process.env.APP_ORIGIN ?? 'http://127.0.0.1:5173',
  rateLimitMax: positiveInteger(process.env.RATE_LIMIT_MAX, 100),
  rateLimitWindowMs: positiveInteger(process.env.RATE_LIMIT_WINDOW_MS, 60_000),
  port: Number(process.env.PORT ?? 3000),
  host: process.env.HOST ?? '127.0.0.1',
  databasePath: process.env.DATABASE_PATH || './data/app.db',
} as const
