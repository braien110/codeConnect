import { afterEach, expect, it, vi } from 'vitest'
import { clearSession, readSession, saveSession } from './session.js'

afterEach(() => {
  clearSession()
  vi.useRealTimers()
})

it('keeps remembered sessions across browser sessions', () => {
  saveSession({ access_token: 'remembered', expires_in: 60 }, true)
  expect(localStorage.length).toBe(1)
  expect(sessionStorage.length).toBe(0)
  expect(readSession().token).toBe('remembered')
})

it('keeps unremembered sessions in session storage and rejects expired tokens', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-12-14T12:00:00Z'))
  saveSession({ access_token: 'temporary', expires_in: 60 }, false)
  expect(sessionStorage.length).toBe(1)
  expect(localStorage.length).toBe(0)
  vi.advanceTimersByTime(60_000)
  expect(readSession()).toBeNull()
  expect(sessionStorage.length).toBe(0)
})
