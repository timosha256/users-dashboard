import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import { UserCard } from '@/entities/user/ui/UserCard'
import type { User } from '@/entities/user/model/types'
import { renderWithProviders } from '@/shared/lib/test-utils'

const mockUser: User = {
  id: 42,
  firstName: 'Ada',
  lastName: 'Lovelace',
  age: 36,
  gender: 'female',
  email: 'ada@analytical.engine',
  phone: '+44 20 7946 0958',
  username: 'ada',
  birthDate: '1815-12-10',
  image: '',
  address: {
    address: '12 Babbage St',
    city: 'London',
    state: 'England',
    postalCode: 'NW1',
    country: 'UK',
  },
  company: {
    name: 'Analytical Engine Ltd',
    department: 'Research',
    title: 'Mathematician',
  },
  bank: {
    cardExpire: '12/30',
    cardNumber: '4111111111111111',
    cardType: 'Visa',
    currency: 'GBP',
    iban: 'GB00ANAL00000000000000',
  },
}

describe('UserCard', () => {
  it('renders name, contact info, and company', () => {
    renderWithProviders(<UserCard user={mockUser} />)

    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText(/ada@analytical\.engine/)).toBeInTheDocument()
    expect(screen.getByText(/\+44 20 7946 0958/)).toBeInTheDocument()
    expect(screen.getByText(/London, UK/)).toBeInTheDocument()
    expect(screen.getByText('Mathematician')).toBeInTheDocument()
    expect(screen.getByText(/Analytical Engine Ltd/)).toBeInTheDocument()
  })

  it('renders avatar fallback initials when no image is provided', () => {
    renderWithProviders(<UserCard user={mockUser} />)
    expect(screen.getByText('AL')).toBeInTheDocument()
  })

  it('links to user details page', () => {
    renderWithProviders(<UserCard user={mockUser} />)
    const link = screen.getByRole('link', { name: 'Ada Lovelace' })
    expect(link).toHaveAttribute('href', '/users/42')
  })
})
