import { api } from '@/lib/api'

export async function getHealth() {
  const response = await api.api.health.$get()
  if (!response.ok) {
    throw new Error('API unavailable')
  }
  return true
}
