import { eq, sql } from 'drizzle-orm'
import { counterState } from '../infrastructure/db/schema.js'
import type { Store } from '../infrastructure/db/store.js'

type CounterListener = (count: number) => void

export class CounterHub {
  #store: Store
  #listeners = new Set<CounterListener>()

  constructor(store: Store) {
    this.#store = store
    this.#store.orm
      .insert(counterState)
      .values({ id: 1, count: 0 })
      .onConflictDoNothing()
      .run()
  }

  get count() {
    const state = this.#store.orm
      .select({ count: counterState.count })
      .from(counterState)
      .where(eq(counterState.id, 1))
      .get()
    return state?.count ?? 0
  }

  subscribe(listener: CounterListener) {
    this.#listeners.add(listener)
    return () => {
      this.#listeners.delete(listener)
    }
  }

  increment() {
    const state = this.#store.orm
      .update(counterState)
      .set({ count: sql`${counterState.count} + 1` })
      .where(eq(counterState.id, 1))
      .returning({ count: counterState.count })
      .get()
    if (!state) {
      throw new Error('Counter state is missing')
    }
    for (const listener of this.#listeners) listener(state.count)
    return state.count
  }

  reset() {
    const state = this.#store.orm
      .update(counterState)
      .set({ count: 0 })
      .where(eq(counterState.id, 1))
      .returning({ count: counterState.count })
      .get()
    if (!state) {
      throw new Error('Counter state is missing')
    }
    for (const listener of this.#listeners) listener(state.count)
    return state.count
  }
}
