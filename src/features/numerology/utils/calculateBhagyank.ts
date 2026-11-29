import { reduceToSingleDigit } from './reduceToSingleDigit'
import type { BirthDateParts, ReductionStep } from './types'

export interface BhagyankResult {
  value: number
  digits: number[]
  sum: number
  steps: ReductionStep[]
}

export function calculateBhagyank(parts: BirthDateParts): BhagyankResult {
  const dd = String(parts.day).padStart(2, '0')
  const mm = String(parts.month).padStart(2, '0')
  const yyyy = String(parts.year)
  const digits = `${dd}${mm}${yyyy}`.split('').map(Number)
  const sum = digits.reduce((total, digit) => total + digit, 0)
  const reduction = reduceToSingleDigit(sum)

  return {
    value: reduction.value,
    digits,
    sum,
    steps: reduction.steps,
  }
}
