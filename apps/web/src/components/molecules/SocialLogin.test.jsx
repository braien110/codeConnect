import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import SocialLogin from './SocialLogin.jsx'

it('offers both supplied providers and reports the selection', async () => {
  const user = userEvent.setup()
  const onSelect = vi.fn()
  render(<SocialLogin onSelect={onSelect} />)
  await user.click(screen.getByRole('button', { name: 'Entrar com GitHub' }))
  expect(onSelect).toHaveBeenLastCalledWith('GitHub')
  await user.click(screen.getByRole('button', { name: 'Entrar com Google' }))
  expect(onSelect).toHaveBeenLastCalledWith('Google')
})
