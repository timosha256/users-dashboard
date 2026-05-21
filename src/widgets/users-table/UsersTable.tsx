import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { UserAvatar, type User } from '@/entities/user'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/table'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Skeleton } from '@/shared/ui/skeleton'
import { ROUTES } from '@/shared/config/routes'
import { capitalize } from '@/shared/lib/formatters'
import { useSort, isSortOrder } from '@/features/sort-users'
import { type SortBy } from '@/shared/config/constants'

interface UsersTableProps {
  users: User[]
  isLoading?: boolean
  pageSize?: number
}

const columns: { key: SortBy; label: string }[] = [
  { key: 'firstName', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'age', label: 'Age' },
]

export function UsersTable({ users, isLoading, pageSize = 12 }: UsersTableProps) {
  const navigate = useNavigate()
  const [{ sortBy, order }, setSort] = useSort()
  const safeOrder = order && isSortOrder(order) ? order : 'asc'

  const toggle = (key: SortBy) => {
    if (sortBy !== key) {
      void setSort({ sortBy: key, order: 'asc' })
    } else if (safeOrder === 'asc') {
      void setSort({ order: 'desc' })
    } else {
      void setSort({ sortBy: null, order: null })
    }
  }

  const renderSortIcon = (key: SortBy) => {
    if (sortBy !== key) return <ChevronsUpDown className="size-3.5 opacity-40" />
    return safeOrder === 'asc' ? (
      <ArrowUp className="size-3.5" />
    ) : (
      <ArrowDown className="size-3.5" />
    )
  }

  return (
    <div className="bg-card overflow-hidden rounded-2xl border shadow-sm">
      <div className="w-full overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              {columns.map((c) => (
                <TableHead key={c.key} className="text-foreground">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggle(c.key)}
                    className="-ml-3 h-8 gap-1.5 font-semibold"
                  >
                    {c.label}
                    {renderSortIcon(c.key)}
                  </Button>
                </TableHead>
              ))}
              <TableHead className="text-foreground hidden font-semibold lg:table-cell">
                Company
              </TableHead>
              <TableHead className="text-foreground hidden font-semibold xl:table-cell">
                Location
              </TableHead>
              <TableHead className="text-foreground text-right font-semibold">Gender</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && users.length === 0
              ? Array.from({ length: pageSize }).map((_, i) => (
                  <TableRow key={`skeleton-${i}`}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Skeleton className="size-10 rounded-full" />
                        <div className="space-y-2">
                          <Skeleton className="h-3.5 w-32" />
                          <Skeleton className="h-3 w-20" />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-3.5 w-40" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-3.5 w-8" />
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <Skeleton className="h-3.5 w-32" />
                    </TableCell>
                    <TableCell className="hidden xl:table-cell">
                      <Skeleton className="h-3.5 w-28" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Skeleton className="ml-auto h-5 w-14" />
                    </TableCell>
                  </TableRow>
                ))
              : users.map((u) => (
                  <TableRow
                    key={u.id}
                    onClick={() => navigate(ROUTES.userDetails(u.id))}
                    className="hover:bg-muted/40 cursor-pointer"
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <UserAvatar
                          firstName={u.firstName}
                          lastName={u.lastName}
                          image={u.image}
                        />
                        <div className="min-w-0">
                          <div className="text-foreground truncate font-medium">
                            {u.firstName} {u.lastName}
                          </div>
                          <div className="text-muted-foreground truncate text-xs">
                            @{u.username}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground max-w-[220px] truncate">
                      {u.email}
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {u.age}
                    </TableCell>
                    <TableCell className="text-muted-foreground hidden max-w-[200px] truncate lg:table-cell">
                      <div className="truncate text-sm">{u.company.name}</div>
                      <div className="truncate text-xs opacity-70">{u.company.title}</div>
                    </TableCell>
                    <TableCell className="text-muted-foreground hidden max-w-[180px] truncate xl:table-cell">
                      {u.address.city}, {u.address.country}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary" className="text-[10px] uppercase tracking-wide">
                        {capitalize(u.gender)}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
