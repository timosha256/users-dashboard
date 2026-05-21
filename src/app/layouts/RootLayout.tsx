import { Outlet } from 'react-router-dom'
import { Header } from '@/widgets/header'
import { Toaster } from '@/shared/ui/sonner'

export function RootLayout() {
  return (
    <div className="bg-background relative flex min-h-svh flex-col">
      <div className="bg-primary/5 pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/15 via-transparent to-transparent" />
      <Header />
      <main className="container mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:py-10">
        <Outlet />
      </main>
      <footer className="text-muted-foreground border-t py-4 text-center text-xs">
        Users Dashboard · built with React, TanStack Query, shadcn/ui · data from{' '}
        <a
          href="https://dummyjson.com/users"
          target="_blank"
          rel="noreferrer"
          className="hover:text-foreground underline-offset-2 hover:underline"
        >
          dummyjson.com
        </a>
      </footer>
      <Toaster richColors closeButton position="bottom-right" />
    </div>
  )
}
