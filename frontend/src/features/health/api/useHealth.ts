import { useQuery } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { components } from '@/shared/api/schema'

type GetHealthResponse = components['schemas']['GetHealthResponse']

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: () => api.get<GetHealthResponse>('/health'),
  })
}
