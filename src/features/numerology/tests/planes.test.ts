import { describe, expect, it } from 'vitest'
import { buildLoShuGrid } from '../utils/buildLoShuGrid'

function plane(grid: ReturnType<typeof buildLoShuGrid>, id: string) {
  const found = grid.planes.find((p) => p.id === id)
  if (!found) throw new Error(`Missing plane ${id}`)
  return found
}

describe('plane analysis', () => {
  it('identifies complete, partial, and empty planes', () => {
    // 01-01-2000 -> digits 0,1,0,1,2,0,0,0 => present 1,2
    const grid = buildLoShuGrid({ day: 1, month: 1, year: 2000 }, 'dob-only')
    expect(plane(grid, 'emotional-plane').status).toBe('empty') // 3,5,7
    expect(plane(grid, 'thought-plane').status).toBe('empty') // 4,3,8
    expect(plane(grid, 'action-plane').status).toBe('partial') // 2 present, 7,6 missing
  })

  it('can detect a complete row and complete diagonal', () => {
    // 23-05-1974 -> digits 2,3,0,5,1,9,7,4 => has 1-7,9 missing 8,6
    const grid = buildLoShuGrid({ day: 23, month: 5, year: 1974 }, 'dob-only')
    expect(plane(grid, 'emotional-plane').status).toBe('complete') // 3,5,7
    expect(plane(grid, 'mental-plane').status).toBe('complete') // 4,9,2
    expect(plane(grid, 'raj-yog').status).toBe('partial') // 4,5,6 missing 6
  })

  it('evaluates all eight planes', () => {
    const grid = buildLoShuGrid({ day: 1, month: 1, year: 2000 }, 'dob-only')
    expect(grid.planes).toHaveLength(8)
  })
})
