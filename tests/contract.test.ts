import { describe, expect, it } from 'vitest'
import { withApp } from './fixtures.js'

describe('OpenAPI contract', () => {
  it('generates the document from the running app', async () => {
    await withApp(async ({ app }) => {
      const response = await app.request('/api/openapi.json')
      expect(response.status).toBe(200)
      const document = (await response.json()) as {
        openapi: string
        paths: Record<string, unknown>
      }

      expect(document.openapi).toBe('3.1.0')
      expect(Object.keys(document.paths)).toHaveLength(5)
      expect(Object.keys(document.paths)).toEqual(
        expect.arrayContaining([
          '/api/events',
          '/api/counter/increment',
          '/api/counter/reset',
          '/api/health',
          '/api/state',
        ]),
      )
    })
  })
})
