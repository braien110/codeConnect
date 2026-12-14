import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import AccountPage from './AccountPage.jsx'

it('shows the authenticated user and lets them leave', async () => {
  const onLogout = vi.fn()
  render(<AccountPage user={{ name: 'Ana', email: 'ana@example.com' }} onLogout={onLogout} />)
  expect(screen.getByText('Olá, Ana!')).toBeInTheDocument()
  expect(screen.getByText('ana@example.com')).toBeInTheDocument()
  await userEvent.setup().click(screen.getByRole('button', { name: 'Sair' }))
  expect(onLogout).toHaveBeenCalledOnce()
})
