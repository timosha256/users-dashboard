import { LayoutGrid, Rows3 } from 'lucide-react'
import { ToggleGroup, ToggleGroupItem } from '@/shared/ui/toggle-group'
import { useViewMode, type ViewMode } from '@/features/toggle-view/model/useViewMode'

export function ViewToggle() {
  const mode = useViewMode((s) => s.mode)
  const setMode = useViewMode((s) => s.setMode)

  return (
    <ToggleGroup
      type="single"
      value={mode}
      onValueChange={(v) => v && setMode(v as ViewMode)}
      variant="outline"
      size="sm"
      className="h-10"
      aria-label="View mode"
    >
      <ToggleGroupItem value="table" className="h-10 px-3" aria-label="Table view">
        <Rows3 className="size-4" />
        <span className="sr-only md:not-sr-only md:ml-1.5">Table</span>
      </ToggleGroupItem>
      <ToggleGroupItem value="grid" className="h-10 px-3" aria-label="Grid view">
        <LayoutGrid className="size-4" />
        <span className="sr-only md:not-sr-only md:ml-1.5">Grid</span>
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
