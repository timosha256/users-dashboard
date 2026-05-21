export function getInitials(firstName?: string | null, lastName?: string | null) {
  const first = (firstName ?? '').trim().charAt(0)
  const last = (lastName ?? '').trim().charAt(0)
  return (first + last).toUpperCase() || '?'
}

export function formatPhone(phone: string | null | undefined) {
  if (!phone) return '—'
  return phone
}

const dateFmt = new Intl.DateTimeFormat('en-GB', {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
})

export function formatDate(value: string | Date | null | undefined) {
  if (!value) return '—'
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return dateFmt.format(date)
}

const currencyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function formatCurrency(value: number | string | null | undefined) {
  if (value == null) return '—'
  const num = typeof value === 'string' ? Number(value.replace(/[^0-9.-]/g, '')) : value
  if (!Number.isFinite(num)) return '—'
  return currencyFmt.format(num)
}

export function formatAddress(address?: {
  address?: string
  city?: string
  state?: string
  country?: string
}) {
  if (!address) return '—'
  return [address.address, address.city, address.state, address.country]
    .filter(Boolean)
    .join(', ')
}

export function capitalize(value: string | null | undefined) {
  if (!value) return ''
  return value.charAt(0).toUpperCase() + value.slice(1)
}
