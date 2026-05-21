import { useEffect } from 'react'
import { AlertCircle, Inbox } from 'lucide-react'
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue'
import { SEARCH_DEBOUNCE_MS } from '@/shared/config/constants'
import { useUsers } from '@/entities/user'
import { UsersStats } from '@/widgets/users-stats'
import { UsersToolbar } from '@/widgets/users-toolbar'
import { UsersTable } from '@/widgets/users-table'
import { UsersGrid } from '@/widgets/users-grid'
import { UsersPagination } from '@/widgets/pagination'
import { useSearchQuery } from '@/features/search-users'
import { useGenderFilter } from '@/features/filter-users'
import { useSort, isSortOrder } from '@/features/sort-users'
import { usePagination } from '@/features/paginate-users'
import { useViewMode } from '@/features/toggle-view'
import { useIsMobile } from '@/shared/hooks/useMediaQuery'
import { Card, CardContent } from '@/shared/ui/card'
import { Button } from '@/shared/ui/button'

export function UsersPage() {
  const [q] = useSearchQuery()
  const debouncedQ = useDebouncedValue(q, SEARCH_DEBOUNCE_MS)
  const [gender] = useGenderFilter()
  const [{ sortBy, order }] = useSort()
  const [{ page, limit }, setPage] = usePagination()
  const storedMode = useViewMode((s) => s.mode)
  const isMobile = useIsMobile()
  const mode = isMobile ? 'grid' : storedMode
  const safeOrder = order && isSortOrder(order) ? order : 'asc'

  const { data, isLoading, isFetching, isError, refetch, error } = useUsers({
    q: debouncedQ,
    gender,
    page,
    limit,
    sortBy: sortBy ?? undefined,
    order: sortBy ? safeOrder : undefined,
  })

  useEffect(() => {
    if (data && page > 1 && data.users.length === 0 && data.total > 0) {
      void setPage({ page: 1 })
    }
  }, [data, page, setPage])

  const users = data?.users ?? []
  const total = data?.total ?? 0
  const showEmpty = !isLoading && !isError && users.length === 0

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Users</h1>
        <p className="text-muted-foreground text-sm">
          Browse, search, and filter all users from the dummyjson API.
        </p>
      </div>

      <UsersStats />

      <UsersToolbar />

      {isError ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <AlertCircle className="text-destructive size-8" />
            <div>
              <p className="font-medium">Failed to load users</p>
              <p className="text-muted-foreground text-sm">
                {error instanceof Error ? error.message : 'Unknown error'}
              </p>
            </div>
            <Button variant="outline" onClick={() => void refetch()}>
              Try again
            </Button>
          </CardContent>
        </Card>
      ) : showEmpty ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <Inbox className="text-muted-foreground size-10" />
            <div>
              <p className="font-medium">No users match your filters</p>
              <p className="text-muted-foreground text-sm">Try resetting your search or filters.</p>
            </div>
          </CardContent>
        </Card>
      ) : mode === 'table' ? (
        <UsersTable users={users} isLoading={isLoading || isFetching} pageSize={limit} />
      ) : (
        <UsersGrid
          users={users}
          isLoading={isLoading || isFetching}
          skeletonCount={Math.min(limit, 12)}
        />
      )}

      {!isError && (users.length > 0 || isLoading) ? (
        <UsersPagination
          total={total}
          page={page}
          limit={limit}
          onPageChange={(p) => void setPage({ page: p })}
          onLimitChange={(l) => void setPage({ page: 1, limit: l })}
        />
      ) : null}
    </div>
  )
}
