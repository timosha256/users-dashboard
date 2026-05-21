import { parseAsString, useQueryState } from 'nuqs'

export function useSearchQuery() {
  return useQueryState(
    'q',
    parseAsString.withDefault('').withOptions({ throttleMs: 300, clearOnDefault: true }),
  )
}
