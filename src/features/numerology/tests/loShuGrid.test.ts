import { describe, expect, it } from 'vitest'
import { buildLoShuGrid } from '../utils/buildLoShuGrid'

describe('Lo Shu grid', () => {
  it('uses the fixed Lo Shu layout', () => {
    const grid = buildLoShuGrid({ day: 17, month: 5, year: 1992 }, 'dob-only')
    expect(grid.layout).toEqual([
      [4, 9, 2],
      [3, 5, 7],
      [8, 1, 6],
    ])
  })

  it('counts DOB digits only in mode A and ignores zeros', () => {
    const grid = buildLoShuGrid({ day: 17, month: 5, year: 1992 }, 'dob-only')
    expect(grid.includedDigits).toEqual([1, 7, 0, 5, 1, 9, 9, 2].filter((d) => d !== 0))
    expect(grid.counts[1]).toBe(2)
    expect(grid.counts[9]).toBe(2)
    expect(grid.counts[0 as number]).toBeUndefined()
    expect(grid.missingNumbers).toEqual([3, 4, 6, 8])
  })

  it('adds core numbers in mode B', () => {
    const parts = { day: 17, month: 5, year: 1992 } // Mulank 8, Bhagyank 7
    const grid = buildLoShuGrid(parts, 'dob-plus-core')
    expect(grid.includedDigits).toEqual([1, 7, 5, 1, 9, 9, 2, 7, 8])
    expect(grid.counts[7]).toBe(2)
    expect(grid.counts[8]).toBe(1)
  })

  it('does not add Mulank in mode B for single-digit day', () => {
    const parts = { day: 8, month: 5, year: 1992 } // Mulank 8, Bhagyank 7
    const grid = buildLoShuGrid(parts, 'dob-plus-core')
    expect(grid.includedDigits).toEqual([8, 5, 1, 9, 9, 2, 7])
  })

  it('detects repeated and missing numbers', () => {
    const grid = buildLoShuGrid({ day: 11, month: 1, year: 2001 }, 'dob-only')
    expect(grid.repeatedNumbers.find((n) => n.number === 1)?.count).toBe(4)
    expect(grid.missingNumbers.length).toBeGreaterThan(0)
  })
})
