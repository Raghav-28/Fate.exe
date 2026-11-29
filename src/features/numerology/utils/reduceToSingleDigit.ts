import type { ReductionStep } from './types'

export function reduceToSingleDigit(value: number): { value: number; steps: ReductionStep[] } {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error('reduceToSingleDigit expects a non-negative integer')
  }

  let current = value
  const steps: ReductionStep[] = []

  while (current > 9) {
    const digits = String(current).split('').map(Number)
    const sum = digits.reduce((total, digit) => total + digit, 0)
    steps.push({ value: current, digits, sum })
    current = sum
  }

  return { value: current, steps }
}
