import { ArrowDown, ArrowUp, ArrowUpDown, Check } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu'
import { SORT_OPTIONS, type SortBy } from '@/shared/config/constants'
import { isSortOrder, useSort } from '@/features/sort-users/model/useSort'

export function SortDropdown() {
  const [{ sortBy, order }, setSort] = useSort()
  const safeOrder = order && isSortOrder(order) ? order : 'asc'
  const activeLabel = SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? 'Sort'

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="h-10 min-w-[140px]" aria-label="Sort users">
          {sortBy ? (
            safeOrder === 'asc' ? (
              <ArrowUp className="size-4" />
            ) : (
              <ArrowDown className="size-4" />
            )
          ) : (
            <ArrowUpDown className="size-4" />
          )}
          <span className="truncate">{sortBy ? activeLabel : 'Sort'}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>Sort by</DropdownMenuLabel>
        {SORT_OPTIONS.map((opt) => (
          <DropdownMenuItem
            key={opt.value}
            onClick={() => void setSort({ sortBy: opt.value as SortBy, order: 'asc' })}
            className="flex items-center justify-between"
          >
            <span>{opt.label}</span>
            {sortBy === opt.value ? <Check className="size-4" /> : null}
          </DropdownMenuItem>
        ))}
        {sortBy ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Direction</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => void setSort({ order: 'asc' })}
              className="flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <ArrowUp className="size-4" /> Ascending
              </span>
              {safeOrder === 'asc' ? <Check className="size-4" /> : null}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => void setSort({ order: 'desc' })}
              className="flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <ArrowDown className="size-4" /> Descending
              </span>
              {safeOrder === 'desc' ? <Check className="size-4" /> : null}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => void setSort({ sortBy: null, order: null })}
              className="text-muted-foreground"
            >
              Reset sorting
            </DropdownMenuItem>
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
