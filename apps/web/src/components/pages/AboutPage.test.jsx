import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import AboutPage from './AboutPage.jsx'

it('shows information about the community', () => {
  render(<AboutPage />)
  expect(screen.getByRole('heading', { name: 'Bem-vindo ao CodeConnect!' })).toBeInTheDocument()
})
