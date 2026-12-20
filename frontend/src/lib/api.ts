import { hc } from 'hono/client'
import type { AppType } from '@/api/app.js'

export const api = hc<AppType>('/')
