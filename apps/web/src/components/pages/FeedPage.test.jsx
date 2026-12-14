import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import FeedPage from './FeedPage.jsx'

it('loads the public feed', async () => {
  const fetch = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ data: [], meta: { last_page: 1 } }) })
  vi.stubGlobal('fetch', fetch)
  render(<FeedPage onNavigate={vi.fn()} />)
  expect(await screen.findByText('Nenhum post encontrado.')).toBeInTheDocument()
  await userEvent.type(screen.getByRole('textbox', { name: 'Buscar posts' }), 'React{enter}')
  expect(fetch).toHaveBeenCalledWith(expect.stringContaining('q=React'), expect.anything())
  vi.unstubAllGlobals()
})
