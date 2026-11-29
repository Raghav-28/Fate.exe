import type { BirthDateParts, BirthDateValidation } from './types'

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

function daysInMonth(month: number, year: number): number {
  if ([4, 6, 9, 11].includes(month)) return 30
  if (month === 2) return isLeapYear(year) ? 29 : 28
  return 31
}

export function parseBirthDate(input: string): BirthDateValidation {
  const value = input.trim()
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) {
    return { valid: false, error: 'Please enter a complete date of birth.' }
  }

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])

  if (year < 1900 || year > 9999) {
    return { valid: false, error: 'Please enter a valid year.' }
  }
  if (month < 1 || month > 12) {
    return { valid: false, error: 'Please enter a valid month.' }
  }

  const maxDay = daysInMonth(month, year)
  if (day < 1 || day > maxDay) {
    return { valid: false, error: 'Please enter a valid calendar date.' }
  }

  const parts: BirthDateParts = { day, month, year }
  const normalized = `${String(day).padStart(2, '0')}-${String(month).padStart(2, '0')}-${year}`
  const entered = new Date(year, month - 1, day)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  if (entered.getTime() > today.getTime()) {
    return { valid: false, error: 'Future dates cannot be used for this reading.' }
  }

  return { valid: true, parts, normalized }
}
