import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import PostThumbnail from './PostThumbnail.jsx'

it('uses the local placeholder when the thumbnail is missing or fails', () => {
  render(<PostThumbnail alt="Projeto" />)
  expect(screen.getByAltText('Projeto').getAttribute('src')).toContain('Placeholder')
  render(<PostThumbnail src="/missing.png" alt="Outra imagem" />)
  fireEvent.error(screen.getByAltText('Outra imagem'))
  expect(screen.getByAltText('Outra imagem').getAttribute('src')).toContain('Placeholder')
})
