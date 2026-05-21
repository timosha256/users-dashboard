import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import type { User } from '@/entities/user/model/types'
import { UserAvatar } from '@/entities/user/ui/UserAvatar'
import { Card, CardContent } from '@/shared/ui/card'
import { Badge } from '@/shared/ui/badge'
import { ROUTES } from '@/shared/config/routes'
import { capitalize } from '@/shared/lib/formatters'

interface UserCardProps {
  user: User
}

export function UserCard({ user }: UserCardProps) {
  return (
    <Card className="group hover:border-primary/40 hover:shadow-primary/5 relative overflow-hidden transition-all hover:shadow-lg">
      <CardContent className="flex flex-col gap-4 p-5">
        <div className="flex items-start gap-3">
          <UserAvatar
            firstName={user.firstName}
            lastName={user.lastName}
            image={user.image}
            className="size-12"
          />
          <div className="min-w-0 flex-1">
            <Link
              to={ROUTES.userDetails(user.id)}
              className="hover:text-primary block truncate text-base font-semibold tracking-tight transition-colors"
            >
              {user.firstName} {user.lastName}
            </Link>
            <p className="text-muted-foreground truncate text-xs">
              @{user.username} · {user.age} y.o.
            </p>
          </div>
          <Badge
            variant="secondary"
            className="shrink-0 text-[10px] uppercase tracking-wide"
          >
            {capitalize(user.gender)}
          </Badge>
        </div>

        <div className="space-y-1.5 text-xs">
          <div className="text-muted-foreground flex items-center gap-2">
            <Mail className="size-3.5 shrink-0" />
            <span className="truncate">{user.email}</span>
          </div>
          <div className="text-muted-foreground flex items-center gap-2">
            <Phone className="size-3.5 shrink-0" />
            <span className="truncate">{user.phone}</span>
          </div>
          <div className="text-muted-foreground flex items-center gap-2">
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">
              {user.address.city}, {user.address.country}
            </span>
          </div>
        </div>

        {user.company.name ? (
          <div className="bg-muted/50 -mx-5 -mb-5 mt-1 border-t px-5 py-3 text-xs">
            <p className="text-foreground truncate font-medium">{user.company.title}</p>
            <p className="text-muted-foreground truncate">
              {user.company.name} · {user.company.department}
            </p>
          </div>
        ) : null}
      </CardContent>
    </Card>
  )
}
