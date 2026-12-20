import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const appState = sqliteTable('app_state', {
  id: integer('id').primaryKey(),
  status: text('status').notNull(),
})

export const counterState = sqliteTable('counter_state', {
  id: integer('id').primaryKey(),
  count: integer('count').notNull().default(0),
})
