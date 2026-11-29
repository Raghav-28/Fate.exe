import numberMeanings from '../data/numberMeanings.json'
import mulankMeanings from '../data/mulankMeanings.json'
import bhagyankMeanings from '../data/bhagyankMeanings.json'
import repeatedNumberMeanings from '../data/repeatedNumberMeanings.json'
import missingNumberMeanings from '../data/missingNumberMeanings.json'
import type { LoShuGridResult, NumerologyConvention } from './types'

interface Meaning {
  title: string
  planet?: string
  shortDescription: string
  fullDescription: string
  strengthThemes: string[]
  reflectionThemes: string[]
}

const numberMap = numberMeanings as Record<string, Meaning>
const mulankMap = mulankMeanings as Record<string, Meaning>
const bhagyankMap = bhagyankMeanings as Record<string, Meaning>
const repeatedMap = repeatedNumberMeanings as Record<string, Meaning>
const missingMap = missingNumberMeanings as Record<string, Meaning>

export interface NumerologyReading {
  convention: NumerologyConvention
  conventionLabel: string
  patternSummary: string
  present: Array<{ number: number; count: number; meaning: Meaning }>
  repeated: Array<{ number: number; count: number; meaning: Meaning }>
  missing: Array<{ number: number; meaning: Meaning }>
  planes: LoShuGridResult['planes']
  mulank: { number: number; meaning: Meaning }
  bhagyank: { number: number; meaning: Meaning }
  overall: string
}

export function generateNumerologyReading(
  grid: LoShuGridResult,
  mulank: number,
  bhagyank: number,
): NumerologyReading {
  const conventionLabel =
    grid.convention === 'dob-only'
      ? 'DOB digits only'
      : 'DOB digits + Mulank/Bhagyank'

  const present = grid.presentNumbers.map((number) => ({
    number,
    count: grid.counts[number],
    meaning: numberMap[String(number)],
  }))
  const repeated = grid.repeatedNumbers.map((entry) => ({
    ...entry,
    meaning: repeatedMap[String(entry.number)],
  }))
  const missing = grid.missingNumbers.map((number) => ({
    number,
    meaning: missingMap[String(number)],
  }))

  const presentThemes = grid.presentNumbers
    .slice(0, 3)
    .map((number) => numberMap[String(number)]?.shortDescription)
    .filter(Boolean)

  const patternSummary = presentThemes.length
    ? `Your grid highlights ${presentThemes.join(' ')}`
    : 'Your grid offers a simple pattern to reflect on.'

  const completePlanes = grid.planes.filter((plane) => plane.status === 'complete').map((plane) => plane.name)
  const overall = `Your Mulank ${mulank} and Bhagyank ${bhagyank} suggest a personal rhythm shaped by ${mulankMap[String(mulank)].strengthThemes[0].toLowerCase()} and ${bhagyankMap[String(bhagyank)].strengthThemes[0].toLowerCase()}. ${
    completePlanes.length
      ? `The ${completePlanes.join(', ')} ${completePlanes.length === 1 ? 'line feels' : 'lines feel'} especially present as reflective themes.`
      : 'Rather than pointing to fixed outcomes, the grid offers areas you may want to notice, strengthen, or balance.'
  }`

  const withPlanet = (n: number, meaning: Meaning): Meaning => ({ ...meaning, planet: meaning.planet ?? numberMap[String(n)]?.planet })

  return {
    convention: grid.convention,
    conventionLabel,
    patternSummary,
    present,
    repeated,
    missing,
    planes: grid.planes,
    mulank: { number: mulank, meaning: withPlanet(mulank, mulankMap[String(mulank)]) },
    bhagyank: { number: bhagyank, meaning: withPlanet(bhagyank, bhagyankMap[String(bhagyank)]) },
    overall,
  }
}
