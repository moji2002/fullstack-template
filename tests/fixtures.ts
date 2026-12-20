import { resolve } from 'node:path'
import { migrate } from 'drizzle-orm/better-sqlite3/migrator'
import { createApp } from '../api/app.js'
import { Store } from '../api/infrastructure/db/store.js'

export const createTestStore = () => {
  const store = new Store(':memory:')
  migrate(store.orm, { migrationsFolder: resolve('drizzle') })
  return store
}

export const withApp = async (
  run: (context: {
    app: ReturnType<typeof createApp>
    store: Store
  }) => Promise<void>,
) => {
  const store = createTestStore()
  try {
    await run({ app: createApp(store), store })
  } finally {
    store.close()
  }
}
