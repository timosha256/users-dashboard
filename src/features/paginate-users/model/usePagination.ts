import { parseAsInteger, useQueryStates } from 'nuqs'
import { DEFAULT_PAGE_SIZE } from '@/shared/config/constants'

export function usePagination() {
  return useQueryStates(
    {
      page: parseAsInteger.withDefault(1).withOptions({ clearOnDefault: true }),
      limit: parseAsInteger.withDefault(DEFAULT_PAGE_SIZE).withOptions({ clearOnDefault: true }),
    },
    { clearOnDefault: true },
  )
}
