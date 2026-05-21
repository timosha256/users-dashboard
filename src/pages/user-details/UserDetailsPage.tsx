import { Link, useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, ArrowLeft, Mail, Phone } from 'lucide-react'
import { useUserById, UserAvatar } from '@/entities/user'
import { UserDetailsTabs } from '@/widgets/user-details-tabs'
import { Button } from '@/shared/ui/button'
import { Badge } from '@/shared/ui/badge'
import { Card, CardContent } from '@/shared/ui/card'
import { Skeleton } from '@/shared/ui/skeleton'
import { ROUTES } from '@/shared/config/routes'
import { capitalize } from '@/shared/lib/formatters'

export function UserDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: user, isLoading, isError, error, refetch } = useUserById(id)

  return (
    <div className="space-y-6">
      <div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="text-muted-foreground hover:text-foreground -ml-2"
        >
          <ArrowLeft className="size-4" /> Back
        </Button>
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
            <Skeleton className="size-24 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-7 w-64" />
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-4 w-52" />
            </div>
          </CardContent>
        </Card>
      ) : isError || !user ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
            <AlertCircle className="text-destructive size-8" />
            <div>
              <p className="font-medium">Could not load user</p>
              <p className="text-muted-foreground text-sm">
                {error instanceof Error ? error.message : 'Unknown error'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => void refetch()}>
                Retry
              </Button>
              <Button asChild variant="ghost">
                <Link to={ROUTES.users}>Back to list</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card className="overflow-hidden">
            <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
              <UserAvatar
                firstName={user.firstName}
                lastName={user.lastName}
                image={user.image}
                className="size-24 ring-4"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    {user.firstName} {user.lastName}
                  </h1>
                  <Badge variant="secondary" className="uppercase">
                    {capitalize(user.gender)}
                  </Badge>
                  {user.role ? <Badge variant="outline">{capitalize(user.role)}</Badge> : null}
                </div>
                <p className="text-muted-foreground mt-1 text-sm">
                  @{user.username} · {user.age} y.o. · {user.address.city}, {user.address.country}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button asChild variant="outline" size="sm">
                    <a href={`mailto:${user.email}`}>
                      <Mail className="size-4" /> Email
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a href={`tel:${user.phone}`}>
                      <Phone className="size-4" /> Call
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <UserDetailsTabs user={user} />
        </>
      )}
    </div>
  )
}
