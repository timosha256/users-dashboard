import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { Button } from '@/shared/ui/button'
import { ROUTES } from '@/shared/config/routes'

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <span className="bg-primary/10 text-primary inline-flex size-14 items-center justify-center rounded-2xl">
        <Compass className="size-7" />
      </span>
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">404</h1>
        <p className="text-muted-foreground">The page you’re looking for doesn’t exist.</p>
      </div>
      <Button asChild>
        <Link to={ROUTES.home}>Back to dashboard</Link>
      </Button>
    </div>
  )
}
