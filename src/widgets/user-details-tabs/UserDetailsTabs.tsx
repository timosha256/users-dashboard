import {
  Banknote,
  Briefcase,
  Coins,
  MapPin,
  User as UserIcon,
} from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs'
import { Card, CardContent } from '@/shared/ui/card'
import { Separator } from '@/shared/ui/separator'
import { Badge } from '@/shared/ui/badge'
import type { User } from '@/entities/user'
import {
  capitalize,
  formatAddress,
  formatDate,
  formatPhone,
} from '@/shared/lib/formatters'

interface UserDetailsTabsProps {
  user: User
}

export function UserDetailsTabs({ user }: UserDetailsTabsProps) {
  return (
    <Tabs defaultValue="profile" className="gap-4">
      <div className="-mx-1 overflow-x-auto px-1">
        <TabsList className="bg-muted/60 inline-flex w-auto">
          <TabsTrigger value="profile" className="gap-1.5">
            <UserIcon className="size-4" /> Profile
          </TabsTrigger>
          <TabsTrigger value="address" className="gap-1.5">
            <MapPin className="size-4" /> Address
          </TabsTrigger>
          <TabsTrigger value="company" className="gap-1.5">
            <Briefcase className="size-4" /> Company
          </TabsTrigger>
          <TabsTrigger value="bank" className="gap-1.5">
            <Banknote className="size-4" /> Bank
          </TabsTrigger>
          {user.crypto ? (
            <TabsTrigger value="crypto" className="gap-1.5">
              <Coins className="size-4" /> Crypto
            </TabsTrigger>
          ) : null}
        </TabsList>
      </div>

      <TabsContent value="profile">
        <Card>
          <CardContent className="grid gap-x-8 gap-y-4 p-5 sm:p-6 md:grid-cols-2">
            <Field label="Full name" value={`${user.firstName} ${user.maidenName ?? ''} ${user.lastName}`.replace(/\s+/g, ' ').trim()} />
            <Field label="Username" value={`@${user.username}`} />
            <Field label="Email" value={user.email} />
            <Field label="Phone" value={formatPhone(user.phone)} />
            <Field label="Age" value={String(user.age)} />
            <Field label="Gender" value={capitalize(user.gender)} />
            <Field label="Birth date" value={formatDate(user.birthDate)} />
            <Field label="Role" value={capitalize(user.role) || '—'} />
            <Field label="Blood group" value={user.bloodGroup ?? '—'} />
            <Field label="University" value={user.university ?? '—'} />
            {user.hair ? (
              <Field label="Hair" value={`${capitalize(user.hair.color)}, ${user.hair.type}`} />
            ) : null}
            {user.eyeColor ? <Field label="Eye color" value={capitalize(user.eyeColor)} /> : null}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="address">
        <Card>
          <CardContent className="space-y-4 p-5 sm:p-6">
            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-wide">Address</p>
              <p className="text-foreground mt-1 text-sm sm:text-base">{formatAddress(user.address)}</p>
            </div>
            <Separator />
            <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              <Field label="City" value={user.address.city} />
              <Field label="State" value={user.address.state} />
              <Field label="Postal" value={user.address.postalCode} />
              <Field label="Country" value={user.address.country} />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="company">
        <Card>
          <CardContent className="grid gap-x-8 gap-y-4 p-5 sm:p-6 md:grid-cols-2">
            <Field label="Company" value={user.company.name} />
            <Field label="Department" value={user.company.department} />
            <Field label="Title" value={user.company.title} />
            {user.company.address ? (
              <Field label="Office" value={formatAddress(user.company.address)} />
            ) : null}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="bank">
        <Card>
          <CardContent className="grid gap-x-8 gap-y-4 p-5 sm:p-6 md:grid-cols-2">
            <Field
              label="Card"
              value={`•••• •••• •••• ${user.bank.cardNumber.slice(-4)}`}
            />
            <Field label="Expires" value={user.bank.cardExpire} />
            <Field label="Card type" value={<Badge variant="secondary">{user.bank.cardType}</Badge>} />
            <Field label="Currency" value={user.bank.currency} />
            <Field label="IBAN" value={user.bank.iban} className="md:col-span-2" />
          </CardContent>
        </Card>
      </TabsContent>

      {user.crypto ? (
        <TabsContent value="crypto">
          <Card>
            <CardContent className="grid gap-x-8 gap-y-4 p-5 sm:p-6 md:grid-cols-2">
              <Field label="Coin" value={user.crypto.coin} />
              <Field label="Network" value={user.crypto.network} />
              <Field label="Wallet" value={user.crypto.wallet} className="md:col-span-2" />
            </CardContent>
          </Card>
        </TabsContent>
      ) : null}
    </Tabs>
  )
}

function Field({
  label,
  value,
  className,
}: {
  label: string
  value: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <p className="text-muted-foreground text-xs uppercase tracking-wide">{label}</p>
      <div className="text-foreground mt-1 break-words text-sm sm:text-base">{value || '—'}</div>
    </div>
  )
}
