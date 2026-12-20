import { describe, expect, it } from 'vitest'
import { CounterHub } from '../api/services/counter.js'
import { createTestStore } from './fixtures.js'

describe('CounterHub', () => {
  it('notifies listeners only when incremented', () => {
    const store = createTestStore()
    try {
      const counter = new CounterHub(store)
      const counts: number[] = []
      const unsubscribe = counter.subscribe((count) => counts.push(count))

      expect(counter.count).toBe(0)
      expect(counts).toEqual([])
      expect(counter.increment()).toBe(1)
      expect(counts).toEqual([1])

      unsubscribe()
      counter.increment()
      expect(counts).toEqual([1])
    } finally {
      store.close()
    }
  })

  it('restores the persisted count', () => {
    const store = createTestStore()
    try {
      const counter = new CounterHub(store)
      counter.increment()
      counter.increment()

      const restored = new CounterHub(store)
      expect(restored.count).toBe(2)
    } finally {
      store.close()
    }
  })

  it('resets and persists the count', () => {
    const store = createTestStore()
    try {
      const counter = new CounterHub(store)
      counter.increment()
      const counts: number[] = []
      const unsubscribe = counter.subscribe((count) => counts.push(count))

      expect(counter.reset()).toBe(0)
      expect(counts).toEqual([0])
      expect(counter.count).toBe(0)
      expect(new CounterHub(store).count).toBe(0)

      unsubscribe()
    } finally {
      store.close()
    }
  })
})
