import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ViewMode = 'table' | 'grid'

interface ViewModeState {
  mode: ViewMode
  setMode: (mode: ViewMode) => void
  toggle: () => void
}

export const useViewMode = create<ViewModeState>()(
  persist(
    (set, get) => ({
      mode: 'table',
      setMode: (mode) => set({ mode }),
      toggle: () => set({ mode: get().mode === 'table' ? 'grid' : 'table' }),
    }),
    { name: 'users-dashboard:view-mode' },
  ),
)
