export interface UsersListKey {
  q?: string
  gender?: string
  page: number
  limit: number
  sortBy?: string
  order?: 'asc' | 'desc'
}

export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (params: UsersListKey) => [...userKeys.lists(), params] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: number | string) => [...userKeys.details(), String(id)] as const,
}
