import { useMemo } from 'react'
import { Activity, Cake, MapPin, Users as UsersIcon } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts'
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/shared/ui/card'
import { Skeleton } from '@/shared/ui/skeleton'
import { fetchUsers } from '@/entities/user/api/userApi'
import { capitalize } from '@/shared/lib/formatters'

const STATS_LIMIT = 100

const AGE_BUCKETS = [
  { label: '<25', min: 0, max: 24 },
  { label: '25–34', min: 25, max: 34 },
  { label: '35–44', min: 35, max: 44 },
  { label: '45–54', min: 45, max: 54 },
  { label: '55+', min: 55, max: 200 },
] as const

const BAR_COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
]

export function UsersStats() {
  const { data, isLoading } = useQuery({
    queryKey: ['users', 'stats', STATS_LIMIT],
    queryFn: () => fetchUsers({ limit: STATS_LIMIT, skip: 0 }),
    staleTime: 5 * 60_000,
  })

  const computed = useMemo(() => {
    const users = data?.users ?? []
    if (users.length === 0) return null

    const byGender = users.reduce<Record<string, number>>((acc, u) => {
      const k = capitalize(u.gender) || 'Other'
      acc[k] = (acc[k] ?? 0) + 1
      return acc
    }, {})

    const avgAge = Math.round(users.reduce((s, u) => s + u.age, 0) / users.length)

    const uniqueCountries = new Set(users.map((u) => u.address.country)).size

    const ageDistribution = AGE_BUCKETS.map((b) => ({
      label: b.label,
      count: users.filter((u) => u.age >= b.min && u.age <= b.max).length,
    }))

    return {
      total: data?.total ?? users.length,
      byGender,
      avgAge,
      uniqueCountries,
      ageDistribution,
      sampleSize: users.length,
    }
  }, [data])

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        icon={<UsersIcon className="size-5" />}
        label="Total users"
        value={isLoading || !computed ? null : computed.total.toLocaleString()}
        hint={computed ? `Sampled ${computed.sampleSize} for stats` : undefined}
      />
      <StatCard
        icon={<Activity className="size-5" />}
        label="By gender"
        value={
          isLoading || !computed
            ? null
            : Object.entries(computed.byGender)
                .map(([k, v]) => `${k}: ${v}`)
                .join(' · ')
        }
        hint="Sample distribution"
      />
      <StatCard
        icon={<Cake className="size-5" />}
        label="Average age"
        value={isLoading || !computed ? null : `${computed.avgAge} y.o.`}
        hint="Mean across sample"
      />
      <StatCard
        icon={<MapPin className="size-5" />}
        label="Countries"
        value={isLoading || !computed ? null : String(computed.uniqueCountries)}
        hint="Unique in sample"
      />

      <Card className="sm:col-span-2 lg:col-span-4">
        <CardContent className="p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold tracking-tight">Age distribution</h3>
              <p className="text-muted-foreground text-xs">
                Based on the first {STATS_LIMIT} users from the API
              </p>
            </div>
          </div>
          <div className="h-40 w-full sm:h-48">
            {isLoading || !computed ? (
              <Skeleton className="h-full w-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={computed.ageDistribution}
                  margin={{ top: 8, right: 4, left: -24, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis
                    dataKey="label"
                    stroke="var(--muted-foreground)"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'var(--muted)', opacity: 0.5 }}
                    contentStyle={{
                      background: 'var(--popover)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      color: 'var(--popover-foreground)',
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {computed.ageDistribution.map((_, i) => (
                      <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

interface StatCardProps {
  icon: React.ReactNode
  label: string
  value: string | null
  hint?: string
}

function StatCard({ icon, label, value, hint }: StatCardProps) {
  return (
    <Card>
      <CardContent className="flex items-start gap-3 p-4 sm:p-5">
        <span className="bg-primary/10 text-primary inline-flex size-10 shrink-0 items-center justify-center rounded-lg">
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
            {label}
          </p>
          {value === null ? (
            <Skeleton className="mt-1.5 h-6 w-24" />
          ) : (
            <p className="text-foreground mt-0.5 truncate text-base font-semibold sm:text-lg">
              {value}
            </p>
          )}
          {hint ? <p className="text-muted-foreground/80 mt-0.5 text-[11px]">{hint}</p> : null}
        </div>
      </CardContent>
    </Card>
  )
}
