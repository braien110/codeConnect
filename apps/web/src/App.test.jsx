import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import App from './App.jsx'

it('opens the login page through the application entry point', () => {
  render(<App />)
  expect(screen.getByRole('form', { name: 'Entrar na CodeConnect' })).toBeInTheDocument()
})
