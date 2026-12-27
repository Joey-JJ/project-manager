import { useMutation } from '@tanstack/react-query'
import { api } from '@/shared/api/client'

export function useLogOut() {
  return useMutation({
    mutationFn: () => api.delete('/sessions/current'),
    // A full page load, so nothing of this user stays in memory
    onSuccess: () => window.location.assign('/login'),
  })
}
