import { useQuery } from '@tanstack/react-query'
import { fetchUserById } from '@/entities/user/api/userApi'
import { userKeys } from '@/entities/user/model/queryKeys'

export function useUserById(id: number | string | undefined) {
  return useQuery({
    queryKey: id != null ? userKeys.detail(id) : ['users', 'detail', 'unknown'],
    queryFn: () => fetchUserById(id as number | string),
    enabled: id != null,
    staleTime: 60_000,
  })
}
