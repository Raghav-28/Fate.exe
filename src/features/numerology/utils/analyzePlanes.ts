import planeDefinitions from '../data/planeDefinitions.json'
import type { GridCounts, PlaneResult } from './types'

interface PlaneData {
  id: string
  name: string
  numbers: [number, number, number]
  tradition: string
  sourceNotes: string
  interpretation: {
    complete: string
    partial: string
    empty: string
  }
}

export function analyzePlanes(counts: GridCounts): PlaneResult[] {
  return (planeDefinitions as PlaneData[]).map((plane) => {
    const present = plane.numbers.filter((number) => counts[number] > 0)
    const missing = plane.numbers.filter((number) => counts[number] === 0)
    const status = present.length === 3 ? 'complete' : present.length === 0 ? 'empty' : 'partial'

    return {
      ...plane,
      status,
      present,
      missing,
    }
  })
}
