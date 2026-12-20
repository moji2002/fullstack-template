import { useMutation } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { incrementCounter, resetCounter } from './api'

export function useCounter() {
  const [count, setCount] = useState(0)
  const [status, setStatus] = useState('Connecting...')
  const incrementMutation = useMutation({
    mutationFn: incrementCounter,
    onSuccess: (count) => setCount(count),
  })
  const resetMutation = useMutation({
    mutationFn: resetCounter,
    onSuccess: (count) => setCount(count),
  })

  useEffect(() => {
    const events = new EventSource('/api/events')
    const onCounter = (event: MessageEvent<string>) => {
      const data = JSON.parse(event.data) as { count?: unknown }
      if (typeof data.count === 'number') {
        setCount(data.count)
        setStatus('Live')
      }
    }

    events.addEventListener('counter', onCounter)
    events.onopen = () => setStatus('Live')
    events.onerror = () => setStatus('Reconnecting...')

    return () => events.close()
  }, [])

  return {
    count,
    status,
    incrementMutation,
    resetMutation,
    isPending: incrementMutation.isPending || resetMutation.isPending,
  }
}
