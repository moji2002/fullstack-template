import { eq } from 'drizzle-orm'
import { describe, expect, it } from 'vitest'
import { appState } from '../api/infrastructure/db/schema.js'
import { createTestStore } from './fixtures.js'

describe('Store', () => {
  it('migrates an isolated database', () => {
    const store = createTestStore()
    try {
      store.orm.insert(appState).values({ id: 1, status: 'ready' }).run()
      const state = store.orm
        .select()
        .from(appState)
        .where(eq(appState.id, 1))
        .get()
      expect(state).toEqual({ id: 1, status: 'ready' })
    } finally {
      store.close()
    }
  })
})
