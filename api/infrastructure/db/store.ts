import { chmodSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import Database from 'better-sqlite3'
import { drizzle, type BetterSQLite3Database } from 'drizzle-orm/better-sqlite3'
import * as schema from './schema.js'

export class Store {
  readonly orm: BetterSQLite3Database<typeof schema>
  readonly sqlite: Database.Database

  constructor(path: string) {
    if (path !== ':memory:') {
      mkdirSync(dirname(path), { recursive: true })
    }
    this.sqlite = new Database(path)
    if (path !== ':memory:') chmodSync(path, 0o600)
    this.sqlite.pragma('journal_mode = WAL')
    this.sqlite.pragma('synchronous = FULL')
    this.sqlite.pragma('foreign_keys = ON')
    this.sqlite.pragma('busy_timeout = 5000')
    this.orm = drizzle(this.sqlite, { schema })
  }

  close() {
    this.sqlite.close()
  }
}
