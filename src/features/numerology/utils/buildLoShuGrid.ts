import { calculateBhagyank } from './calculateBhagyank'
import { calculateMulank } from './calculateMulank'
import { nonZeroDateDigits } from './extractDateDigits'
import type { BirthDateParts, GridCounts, LoShuGridResult, NumerologyConvention } from './types'
import { analyzePlanes } from './analyzePlanes'

export const LO_SHU_LAYOUT: number[][] = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
]

export function buildLoShuGrid(parts: BirthDateParts, convention: NumerologyConvention): LoShuGridResult {
  const includedDigits = nonZeroDateDigits(parts)

  if (convention === 'dob-plus-core') {
    const bhagyank = calculateBhagyank(parts)
    includedDigits.push(bhagyank.value)
    if (parts.day >= 10) {
      includedDigits.push(calculateMulank(parts).value)
    }
  }

  const counts: GridCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 }
  for (const digit of includedDigits) {
    if (digit >= 1 && digit <= 9) counts[digit] += 1
  }

  const presentNumbers = Object.keys(counts)
    .map(Number)
    .filter((digit) => counts[digit] > 0)
  const missingNumbers = Object.keys(counts)
    .map(Number)
    .filter((digit) => counts[digit] === 0)
  const repeatedNumbers = Object.keys(counts)
    .map(Number)
    .filter((digit) => counts[digit] > 1)
    .map((number) => ({ number, count: counts[number] }))

  return {
    convention,
    layout: LO_SHU_LAYOUT,
    counts,
    includedDigits,
    presentNumbers,
    missingNumbers,
    repeatedNumbers,
    planes: analyzePlanes(counts),
  }
}
