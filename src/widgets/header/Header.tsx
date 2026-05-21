import { Link } from 'react-router-dom'
import { Users } from 'lucide-react'
import { ThemeToggle } from '@/features/toggle-theme'
import { ROUTES } from '@/shared/config/routes'

export function Header() {
  return (
    <header className="bg-background/70 sticky top-0 z-30 w-full border-b backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to={ROUTES.home} className="group flex items-center gap-2">
          <span className="from-primary to-primary/60 inline-flex size-9 items-center justify-center rounded-xl bg-gradient-to-br text-primary-foreground shadow-sm shadow-primary/30 transition-transform group-hover:scale-105">
            <Users className="size-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight">Users Dashboard</span>
            <span className="text-muted-foreground hidden text-[11px] sm:block">
              Production-grade FSD playground
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-1">
          <a
            href="https://dummyjson.com/users"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground hidden text-sm font-medium md:inline-block"
          >
            API docs
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
