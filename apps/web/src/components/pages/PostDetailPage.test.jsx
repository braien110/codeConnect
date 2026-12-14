import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import PostDetailPage from './PostDetailPage.jsx'

it('lets guests read a post and points them to login for comments', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ data: { id: 1, title: 'Post', body: 'Texto', tags: [], author: { name: 'Ana' }, comments: [], comments_count: 0, likes_count: 0 } }) }))
  render(<PostDetailPage id="1" onNavigate={vi.fn()} />)
  expect(await screen.findByText('Post')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Entre para comentar' })).toBeInTheDocument()
  vi.unstubAllGlobals()
})
