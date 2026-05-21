import type { ReactNode } from 'react'
import { render, type RenderOptions } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { NuqsTestingAdapter } from 'nuqs/adapters/testing'

interface ProvidersProps {
  children: ReactNode
  route?: string
  searchParams?: string
}

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: 0, staleTime: 0 },
      mutations: { retry: false },
    },
  })
}

export function AllProviders({ children, route = '/', searchParams = '' }: ProvidersProps) {
  const client = createTestQueryClient()
  return (
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[route]}>
        <NuqsTestingAdapter searchParams={searchParams}>{children}</NuqsTestingAdapter>
      </MemoryRouter>
    </QueryClientProvider>
  )
}

export function renderWithProviders(
  ui: ReactNode,
  { route, searchParams, ...options }: { route?: string; searchParams?: string } & RenderOptions = {},
) {
  return render(ui, {
    wrapper: ({ children }) => (
      <AllProviders route={route} searchParams={searchParams}>
        {children}
      </AllProviders>
    ),
    ...options,
  })
}
