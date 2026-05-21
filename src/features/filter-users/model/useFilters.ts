import { parseAsString, useQueryState } from 'nuqs'

export function useGenderFilter() {
  return useQueryState(
    'gender',
    parseAsString.withDefault('').withOptions({ clearOnDefault: true }),
  )
}
