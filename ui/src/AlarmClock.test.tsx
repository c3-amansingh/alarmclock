import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import AlarmClock from './AlarmClock'
vi.mock('./lib/c3', () => ({
  c3Read: () => Promise.resolve({ objs: [{ id: 'A1', label: 'Wake up', time: '07:00', enabled: true }] }),
  c3Write: () => Promise.resolve({}),
}))
describe('AlarmClock', () => {
  it('renders alarms from the backend', async () => {
    render(<AlarmClock />)
    expect(await screen.findByText('Wake up')).toBeInTheDocument()
  })
})
