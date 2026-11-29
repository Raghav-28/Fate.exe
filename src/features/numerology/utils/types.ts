export type NumerologyConvention = 'dob-only' | 'dob-plus-core'

export interface BirthDateParts {
  day: number
  month: number
  year: number
}

export interface BirthDateValidation {
  valid: boolean
  error?: string
  parts?: BirthDateParts
  normalized?: string
}

export interface ReductionStep {
  value: number
  digits: number[]
  sum: number
}

export interface GridCounts {
  [digit: number]: number
}

export interface PlaneDefinition {
  id: string
  name: string
  numbers: [number, number, number]
  tradition: string
  sourceNotes: string
}

export interface PlaneResult extends PlaneDefinition {
  status: 'complete' | 'partial' | 'empty'
  present: number[]
  missing: number[]
  interpretation: {
    complete: string
    partial: string
    empty: string
  }
}

export interface LoShuGridResult {
  convention: NumerologyConvention
  layout: number[][]
  counts: GridCounts
  includedDigits: number[]
  presentNumbers: number[]
  missingNumbers: number[]
  repeatedNumbers: Array<{ number: number; count: number }>
  planes: PlaneResult[]
}
