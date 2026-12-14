import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import CreatePostPage from './CreatePostPage.jsx'

it('shows required post fields and image fallback guidance', () => {
  render(<CreatePostPage onNavigate={vi.fn()} />)
  expect(screen.getByRole('form', { name: 'Novo post' })).toBeInTheDocument()
  expect(screen.getByText('Sem imagem? Usaremos uma capa padrão.')).toBeInTheDocument()
})
