import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import AuthLayout from './AuthLayout.jsx'

it('accepts an independent banner and form content for another authentication screen', () => {
  render(<AuthLayout banner="/cadastro.png" bannerAlt="Banner de cadastro"><h1>Cadastro</h1></AuthLayout>)
  expect(screen.getByRole('img', { name: 'Banner de cadastro' })).toHaveAttribute('src', '/cadastro.png')
  expect(screen.getByRole('main')).toContainElement(screen.getByRole('heading', { name: 'Cadastro' }))
})
