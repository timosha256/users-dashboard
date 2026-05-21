import { describe, expect, it } from 'vitest'
import {
  capitalize,
  formatAddress,
  formatPhone,
  getInitials,
} from '@/shared/lib/formatters'

describe('formatters', () => {
  it('getInitials returns first letters uppercased', () => {
    expect(getInitials('Ada', 'Lovelace')).toBe('AL')
    expect(getInitials('  ada', '  lovelace')).toBe('AL')
    expect(getInitials('', '')).toBe('?')
    expect(getInitials(null, null)).toBe('?')
  })

  it('formatPhone returns em dash when value is empty', () => {
    expect(formatPhone(null)).toBe('—')
    expect(formatPhone('+1 555 010 1010')).toBe('+1 555 010 1010')
  })

  it('capitalize handles empty values', () => {
    expect(capitalize('male')).toBe('Male')
    expect(capitalize('')).toBe('')
    expect(capitalize(undefined)).toBe('')
  })

  it('formatAddress joins non-empty parts', () => {
    expect(
      formatAddress({ address: '5 Apple', city: 'Cupertino', state: 'CA', country: 'USA' }),
    ).toBe('5 Apple, Cupertino, CA, USA')
    expect(formatAddress(undefined)).toBe('—')
  })
})
