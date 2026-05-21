import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar'
import { cn } from '@/shared/lib/cn'
import { getInitials } from '@/shared/lib/formatters'

interface UserAvatarProps {
  firstName: string
  lastName: string
  image?: string | null
  className?: string
}

export function UserAvatar({ firstName, lastName, image, className }: UserAvatarProps) {
  return (
    <Avatar className={cn('size-10 ring-2 ring-border', className)}>
      {image ? (
        <AvatarImage src={image} alt={`${firstName} ${lastName}`} loading="lazy" />
      ) : null}
      <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
        {getInitials(firstName, lastName)}
      </AvatarFallback>
    </Avatar>
  )
}
