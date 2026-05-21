import type { ReactNode } from 'react'
import { NuqsAdapter } from 'nuqs/adapters/react-router/v7'

export function NuqsProvider({ children }: { children: ReactNode }) {
  return <NuqsAdapter>{children}</NuqsAdapter>
}
