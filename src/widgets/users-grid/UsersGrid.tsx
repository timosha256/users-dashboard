import { UserCard, type User } from '@/entities/user'
import { Skeleton } from '@/shared/ui/skeleton'

interface UsersGridProps {
  users: User[]
  isLoading?: boolean
  skeletonCount?: number
}

export function UsersGrid({ users, isLoading, skeletonCount = 8 }: UsersGridProps) {
  if (isLoading && users.length === 0) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <Skeleton key={i} className="h-56 w-full rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {users.map((u) => (
        <UserCard key={u.id} user={u} />
      ))}
    </div>
  )
}
