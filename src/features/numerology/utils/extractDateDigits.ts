import type { BirthDateParts } from './types'

export function extractDateDigits(parts: BirthDateParts): number[] {
  const dd = String(parts.day).padStart(2, '0')
  const mm = String(parts.month).padStart(2, '0')
  const yyyy = String(parts.year)
  return `${dd}${mm}${yyyy}`.split('').map(Number)
}

export function nonZeroDateDigits(parts: BirthDateParts): number[] {
  return extractDateDigits(parts).filter((digit) => digit !== 0)
}
