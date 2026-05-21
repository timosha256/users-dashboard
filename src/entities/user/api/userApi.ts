import { httpClient } from '@/shared/api/httpClient'
import { userSchema, usersResponseSchema } from '@/entities/user/model/schemas'
import type { User, UsersResponse } from '@/entities/user/model/types'

export interface FetchUsersParams {
  limit: number
  skip: number
  sortBy?: string
  order?: 'asc' | 'desc'
}

export interface SearchUsersParams extends FetchUsersParams {
  q: string
}

export interface FilterUsersParams extends FetchUsersParams {
  key: string
  value: string
}

export async function fetchUsers(params: FetchUsersParams): Promise<UsersResponse> {
  const { data } = await httpClient.get('/users', { params })
  return usersResponseSchema.parse(data)
}

export async function searchUsers(params: SearchUsersParams): Promise<UsersResponse> {
  const { data } = await httpClient.get('/users/search', { params })
  return usersResponseSchema.parse(data)
}

export async function filterUsers(params: FilterUsersParams): Promise<UsersResponse> {
  const { data } = await httpClient.get('/users/filter', { params })
  return usersResponseSchema.parse(data)
}

export async function fetchUserById(id: number | string): Promise<User> {
  const { data } = await httpClient.get(`/users/${id}`)
  return userSchema.parse(data)
}
