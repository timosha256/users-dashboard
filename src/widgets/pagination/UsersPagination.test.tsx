import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderWithProviders } from '@/shared/lib/test-utils'
import { UsersPagination } from '@/widgets/pagination/UsersPagination'

describe('UsersPagination', () => {
  it('shows correct range and total', () => {
    renderWithProviders(
      <UsersPagination
        total={208}
        page={3}
        limit={12}
        onPageChange={() => {}}
        onLimitChange={() => {}}
      />,
    )
    expect(screen.getByText(/25/)).toBeInTheDocument()
    expect(screen.getByText(/36/)).toBeInTheDocument()
    expect(screen.getByText(/208/)).toBeInTheDocument()
  })

  it('triggers onPageChange when next is clicked', async () => {
    const user = userEvent.setup()
    const onPageChange = vi.fn()
    renderWithProviders(
      <UsersPagination
        total={48}
        page={1}
        limit={12}
        onPageChange={onPageChange}
        onLimitChange={() => {}}
      />,
    )
    await user.click(screen.getByRole('link', { name: /next/i }))
    expect(onPageChange).toHaveBeenCalledWith(2)
  })
})
