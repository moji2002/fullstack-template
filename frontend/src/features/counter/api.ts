import { api } from '@/lib/api'

async function parseCounterResponse(response: Response): Promise<number> {
  if (!response.ok) {
    throw new Error('Update failed')
  }
  const data: unknown = await response.json()
  if (
    typeof data === 'object' &&
    data !== null &&
    'count' in data &&
    typeof data.count === 'number'
  ) {
    return data.count
  }
  throw new Error('Update failed')
}

export async function incrementCounter() {
  const response = await api.api.counter.increment.$post({ json: {} })
  return parseCounterResponse(response)
}

export async function resetCounter() {
  const response = await api.api.counter.reset.$post({ json: {} })
  return parseCounterResponse(response)
}
