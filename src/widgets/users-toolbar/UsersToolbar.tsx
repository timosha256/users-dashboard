import { SearchInput } from '@/features/search-users'
import { FiltersPanel, FiltersSheet } from '@/features/filter-users'
import { SortDropdown } from '@/features/sort-users'
import { ViewToggle } from '@/features/toggle-view'
import { useIsTabletOrAbove } from '@/shared/hooks/useMediaQuery'

export function UsersToolbar() {
  const showInlineFilters = useIsTabletOrAbove()

  return (
    <div className="bg-card rounded-2xl border p-3 shadow-sm sm:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="lg:max-w-md lg:flex-1">
          <SearchInput />
        </div>
        <div className="flex flex-wrap items-center gap-2 lg:ml-auto">
          {showInlineFilters ? <FiltersPanel /> : <FiltersSheet />}
          <SortDropdown />
          <ViewToggle />
        </div>
      </div>
    </div>
  )
}
