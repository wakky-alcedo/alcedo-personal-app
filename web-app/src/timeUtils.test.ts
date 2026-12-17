import { describe, it, expect } from 'vitest'
import { previousDay } from './timeUtils.ts'

describe('previousDay', () => {
  it('returns the calendar day before, across month and year boundaries', () => {
    expect(previousDay('2026-08-05')).toBe('2026-08-04')
    expect(previousDay('2026-03-01')).toBe('2026-02-28')
    expect(previousDay('2027-01-01')).toBe('2026-12-31')
  })
})
