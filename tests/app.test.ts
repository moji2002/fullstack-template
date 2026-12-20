import { describe, expect, it } from 'vitest'
import { withApp } from './fixtures.js'

const origin = 'http://127.0.0.1:5173'

describe('API', () => {
  it('serves health and database-backed state', async () => {
    await withApp(async ({ app }) => {
      const health = await app.request('/api/health')
      expect(health.status).toBe(200)
      expect(await health.text()).toBe('')

      const state = await app.request('/api/state')
      expect(state.status).toBe(200)
      expect(await state.json()).toEqual({ status: 'ready' })
    })
  })

  it('returns stable validation errors', async () => {
    await withApp(async ({ app }) => {
      const response = await app.request('/api/health?unexpected=value')
      expect(response.status).toBe(400)
      expect(await response.json()).toEqual({
        message: 'The request is invalid.',
        error: 'validation_failed',
      })
    })
  })

  it('protects mutations and returns stable 404 responses', async () => {
    await withApp(async ({ app }) => {
      const missingOrigin = await app.request('/api/health', {
        method: 'POST',
      })
      expect(missingOrigin.status).toBe(403)
      expect(await missingOrigin.json()).toEqual({
        message: 'The request origin is invalid.',
        error: 'untrusted_origin',
      })

      const missingContentType = await app.request('/api/health', {
        method: 'POST',
        headers: { origin },
      })
      expect(missingContentType.status).toBe(400)
      expect(await missingContentType.json()).toEqual({
        message: 'The request must use JSON.',
        error: 'json_content_type_required',
      })

      const notFound = await app.request('/api/missing')
      expect(notFound.status).toBe(404)
      expect(await notFound.json()).toEqual({
        message: 'Route not found.',
        error: 'route_not_found',
      })
    })
  })

  it('increments the counter only when requested', async () => {
    await withApp(async ({ app }) => {
      const first = await app.request('/api/counter/increment', {
        method: 'POST',
        headers: { origin, 'content-type': 'application/json' },
        body: '{}',
      })
      expect(first.status).toBe(200)
      expect(await first.json()).toEqual({ count: 1 })

      const second = await app.request('/api/counter/increment', {
        method: 'POST',
        headers: { origin, 'content-type': 'application/json' },
        body: '{}',
      })
      expect(second.status).toBe(200)
      expect(await second.json()).toEqual({ count: 2 })
    })
  })

  it('resets the counter only when requested', async () => {
    await withApp(async ({ app }) => {
      const increment = await app.request('/api/counter/increment', {
        method: 'POST',
        headers: { origin, 'content-type': 'application/json' },
        body: '{}',
      })
      expect(increment.status).toBe(200)

      const reset = await app.request('/api/counter/reset', {
        method: 'POST',
        headers: { origin, 'content-type': 'application/json' },
        body: '{}',
      })
      expect(reset.status).toBe(200)
      expect(await reset.json()).toEqual({ count: 0 })

      const afterReset = await app.request('/api/counter/increment', {
        method: 'POST',
        headers: { origin, 'content-type': 'application/json' },
        body: '{}',
      })
      expect(afterReset.status).toBe(200)
      expect(await afterReset.json()).toEqual({ count: 1 })
    })
  })

  it('returns a stable body-limit error', async () => {
    await withApp(async ({ app }) => {
      const response = await app.request('/api/health', {
        method: 'POST',
        headers: { origin, 'content-type': 'application/json' },
        body: 'x'.repeat(70 * 1024),
      })
      expect(response.status).toBe(413)
      expect(await response.json()).toEqual({
        message: 'The request is too large.',
        error: 'request_too_large',
      })
    })
  })
})
