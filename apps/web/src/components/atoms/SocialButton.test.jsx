import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import SocialButton from './SocialButton.jsx'

it('identifies the provider and activates its handler', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  render(<SocialButton provider="GitHub" image="/github.png" onClick={onClick}>Github</SocialButton>)
  await user.click(screen.getByRole('button', { name: 'Entrar com GitHub' }))
  expect(onClick).toHaveBeenCalledOnce()
})
