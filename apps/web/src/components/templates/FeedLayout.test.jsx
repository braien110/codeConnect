import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import FeedLayout from './FeedLayout.jsx'

it('shows login for guests and logout for authenticated users', () => {
  const { rerender } = render(<FeedLayout onNavigate={vi.fn()}><p>Conteúdo</p></FeedLayout>)
  expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()
  rerender(<FeedLayout user={{ name: 'Ana' }} onNavigate={vi.fn()} onLogout={vi.fn()}><p>Conteúdo</p></FeedLayout>)
  expect(screen.getByRole('button', { name: 'Sair' })).toBeInTheDocument()
})
