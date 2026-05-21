import { Search, X } from 'lucide-react'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
import { cn } from '@/shared/lib/cn'
import { useSearchQuery } from '@/features/search-users/model/useSearchQuery'

interface SearchInputProps {
  className?: string
  placeholder?: string
}

export function SearchInput({ className, placeholder = 'Search users…' }: SearchInputProps) {
  const [query, setQuery] = useSearchQuery()

  return (
    <div className={cn('relative w-full', className)}>
      <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
      <Input
        type="search"
        inputMode="search"
        autoComplete="off"
        value={query}
        onChange={(e) => void setQuery(e.target.value || null)}
        placeholder={placeholder}
        aria-label="Search users"
        className="h-10 pr-9 pl-9"
      />
      {query ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => void setQuery(null)}
          className="absolute top-1/2 right-1.5 -translate-y-1/2"
          aria-label="Clear search"
        >
          <X className="size-4" />
        </Button>
      ) : null}
    </div>
  )
}
