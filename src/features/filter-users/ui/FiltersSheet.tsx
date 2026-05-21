import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/shared/ui/sheet'
import { Badge } from '@/shared/ui/badge'
import { FiltersPanel } from '@/features/filter-users/ui/FiltersPanel'
import { useGenderFilter } from '@/features/filter-users/model/useFilters'

export function FiltersSheet() {
  const [open, setOpen] = useState(false)
  const [gender] = useGenderFilter()
  const activeCount = gender ? 1 : 0

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="relative h-10">
          <SlidersHorizontal className="size-4" />
          Filters
          {activeCount > 0 ? (
            <Badge
              className="bg-primary text-primary-foreground absolute -top-1 -right-1 size-5 rounded-full p-0 text-[10px]"
              aria-label={`${activeCount} active filter`}
            >
              {activeCount}
            </Badge>
          ) : null}
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[88vw] max-w-sm">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Refine the user list. Changes apply immediately.</SheetDescription>
        </SheetHeader>
        <div className="px-4 pb-4">
          <FiltersPanel orientation="vertical" />
        </div>
        <SheetFooter>
          <Button onClick={() => setOpen(false)} className="w-full">
            Done
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
