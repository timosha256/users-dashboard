import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/shared/lib/test-utils'
import { SearchInput } from '@/features/search-users/ui/SearchInput'

describe('SearchInput', () => {
  it('reflects the current URL ?q value', () => {
    renderWithProviders(<SearchInput />, { searchParams: '?q=ada' })
    expect(screen.getByRole('searchbox', { name: /search users/i })).toHaveValue('ada')
  })

  it('renders empty when no query param is present', () => {
    renderWithProviders(<SearchInput />)
    expect(screen.getByRole('searchbox', { name: /search users/i })).toHaveValue('')
  })

  it('clear button appears once user types and resets the input', async () => {
    const user = userEvent.setup()
    renderWithProviders(<SearchInput />, { searchParams: '?q=ada' })

    const input = screen.getByRole('searchbox', { name: /search users/i })
    expect(input).toHaveValue('ada')

    await user.click(screen.getByRole('button', { name: /clear search/i }))
    expect(input).toHaveValue('')
  })
})
