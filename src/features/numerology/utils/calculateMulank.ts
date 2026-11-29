import { reduceToSingleDigit } from './reduceToSingleDigit'
import type { BirthDateParts, ReductionStep } from './types'

export interface MulankResult {
  value: number
  day: number
  steps: ReductionStep[]
}

export function calculateMulank(parts: BirthDateParts): MulankResult {
  const reduction = reduceToSingleDigit(parts.day)
  return {
    value: reduction.value,
    day: parts.day,
    steps: reduction.steps,
  }
}
