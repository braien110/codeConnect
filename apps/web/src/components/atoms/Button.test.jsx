import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import Button from './Button.jsx'

it('supports activation and prevents activation while disabled', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  const { rerender } = render(<Button onClick={onClick}>Login</Button>)
  await user.click(screen.getByRole('button', { name: 'Login' }))
  expect(onClick).toHaveBeenCalledOnce()
  rerender(<Button onClick={onClick} disabled>Login</Button>)
  await user.click(screen.getByRole('button', { name: 'Login' }))
  expect(onClick).toHaveBeenCalledOnce()
})
