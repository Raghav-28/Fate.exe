import { describe, expect, it } from 'vitest'
import { parseBirthDate } from '../utils/validateBirthDate'
import { reduceToSingleDigit } from '../utils/reduceToSingleDigit'
import { calculateMulank } from '../utils/calculateMulank'
import { calculateBhagyank } from '../utils/calculateBhagyank'

describe('numerology calculations', () => {
  it('validates a real date and rejects invalid calendar dates', () => {
    expect(parseBirthDate('1992-05-17').valid).toBe(true)
    expect(parseBirthDate('2024-02-29').valid).toBe(true)
    expect(parseBirthDate('2023-02-29').valid).toBe(false)
    expect(parseBirthDate('1992-13-01').valid).toBe(false)
  })

  it('rejects future dates', () => {
    expect(parseBirthDate('2099-01-01').error).toMatch(/Future/i)
  })

  it('reduces numbers to a single digit', () => {
    expect(reduceToSingleDigit(8)).toEqual({ value: 8, steps: [] })
    expect(reduceToSingleDigit(17).value).toBe(8)
    expect(reduceToSingleDigit(29).value).toBe(2)
  })

  it('calculates Mulank from birth day', () => {
    expect(calculateMulank({ day: 8, month: 5, year: 1992 }).value).toBe(8)
    expect(calculateMulank({ day: 17, month: 5, year: 1992 }).value).toBe(8)
    expect(calculateMulank({ day: 29, month: 5, year: 1992 }).value).toBe(2)
  })

  it('calculates Bhagyank from full DOB digits', () => {
    const result = calculateBhagyank({ day: 17, month: 5, year: 1992 })
    expect(result.sum).toBe(34)
    expect(result.value).toBe(7)
  })
})
