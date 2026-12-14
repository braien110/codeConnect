import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import PostCard from './PostCard.jsx'

it('renders post content and actions', () => {
  render(<PostCard post={{ id: 1, title: 'Post de teste', body: 'Descrição', tags: ['React'], author: { name: 'Ana' }, likes_count: 0, comments_count: 0 }} onOpen={vi.fn()} onLike={vi.fn()} />)
  expect(screen.getByText('Post de teste')).toBeInTheDocument()
  expect(screen.getByText('React')).toBeInTheDocument()
})
