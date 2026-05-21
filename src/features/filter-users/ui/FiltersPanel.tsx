import { X } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select'
import { cn } from '@/shared/lib/cn'
import { GENDER_OPTIONS } from '@/shared/config/constants'
import { useGenderFilter } from '@/features/filter-users/model/useFilters'

interface FiltersPanelProps {
  className?: string
  orientation?: 'horizontal' | 'vertical'
}

export function FiltersPanel({ className, orientation = 'horizontal' }: FiltersPanelProps) {
  const [gender, setGender] = useGenderFilter()

  const hasFilters = !!gender

  return (
    <div
      className={cn(
        'flex gap-2',
        orientation === 'vertical' ? 'flex-col items-stretch' : 'flex-wrap items-center',
        className,
      )}
    >
      <div className={cn('flex flex-col gap-1.5', orientation === 'vertical' && 'w-full')}>
        {orientation === 'vertical' ? (
          <label className="text-foreground text-sm font-medium">Gender</label>
        ) : null}
        <Select value={gender || 'all'} onValueChange={(v) => setGender(v === 'all' ? null : v)}>
          <SelectTrigger
            className={cn('h-10', orientation === 'vertical' ? 'w-full' : 'w-[140px]')}
            aria-label="Filter by gender"
          >
            <SelectValue placeholder="Gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All genders</SelectItem>
            {GENDER_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {hasFilters ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setGender(null)}
          className={cn(orientation === 'vertical' && 'mt-2 self-start')}
        >
          <X className="size-4" />
          Reset
        </Button>
      ) : null}
    </div>
  )
}
