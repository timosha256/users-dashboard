import { parseAsString, parseAsStringLiteral, useQueryStates } from 'nuqs'
import { SORT_OPTIONS, type SortBy, type SortOrder } from '@/shared/config/constants'

const sortValues = SORT_OPTIONS.map((o) => o.value) as readonly SortBy[]

export function useSort() {
  return useQueryStates(
    {
      sortBy: parseAsStringLiteral(sortValues).withOptions({ clearOnDefault: true }),
      order: parseAsString.withDefault('asc').withOptions({ clearOnDefault: true }),
    },
    { clearOnDefault: true },
  )
}

export function isSortOrder(value: string): value is SortOrder {
  return value === 'asc' || value === 'desc'
}
