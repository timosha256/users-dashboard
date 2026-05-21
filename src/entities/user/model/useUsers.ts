import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { fetchUsers, filterUsers, searchUsers } from '@/entities/user/api/userApi'
import { userKeys, type UsersListKey } from '@/entities/user/model/queryKeys'

export function useUsers(params: UsersListKey) {
  const { q, gender, page, limit, sortBy, order } = params
  const skip = Math.max(0, (page - 1) * limit)

  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => {
      if (q && q.trim().length > 0) {
        return searchUsers({ q: q.trim(), limit, skip, sortBy, order })
      }
      if (gender) {
        return filterUsers({ key: 'gender', value: gender, limit, skip, sortBy, order })
      }
      return fetchUsers({ limit, skip, sortBy, order })
    },
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  })
}
