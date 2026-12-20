import { useQuery } from '@tanstack/react-query'
import { getHealth } from './api'

export function useHealth() {
  return useQuery({
    queryKey: ['api', 'health'],
    queryFn: getHealth,
    retry: false,
  })
}
