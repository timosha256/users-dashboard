export const DEFAULT_PAGE_SIZE = 12
export const PAGE_SIZE_OPTIONS = [12, 24, 48, 96] as const

export const SEARCH_DEBOUNCE_MS = 300

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
] as const

export const SORT_OPTIONS = [
  { value: 'firstName', label: 'First name' },
  { value: 'lastName', label: 'Last name' },
  { value: 'age', label: 'Age' },
  { value: 'email', label: 'Email' },
] as const

export type SortBy = (typeof SORT_OPTIONS)[number]['value']
export type SortOrder = 'asc' | 'desc'
