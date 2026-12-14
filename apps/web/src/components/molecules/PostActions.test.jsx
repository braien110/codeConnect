import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import PostActions from './PostActions.jsx'

it('activates the like and comment actions', async () => {
  const onLike = vi.fn()
  const onComments = vi.fn()
  render(<PostActions post={{ id: 1, likes_count: 2, comments_count: 3 }} onLike={onLike} onComments={onComments} />)
  await userEvent.click(screen.getByRole('button', { name: 'Curtir' }))
  await userEvent.click(screen.getByRole('button', { name: 'Ver comentários' }))
  expect(onLike).toHaveBeenCalledOnce()
  expect(onComments).toHaveBeenCalledOnce()
})
