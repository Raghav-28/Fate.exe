export interface CardText {
  short: string
  meaning: string
  love?: string
  career?: string
  finance?: string
}

export interface TarotCard {
  id: string
  sourceId: number
  name: string
  arcana: 'major' | 'minor'
  suit: string | null
  rank: string | null
  number: number
  image: string
  keywords: string[]
  upright: CardText
  reversed: CardText
  element: string | null
  astrological: string | null
}

export interface Palette {
  primary: string
  secondary: string
  glow: string
  dark: string
}

export type Scene =
  | 'welcome'
  | 'awakening'
  | 'selecting'
  | 'revealing'
  | 'meaning'
  | 'spread'
  | 'summary'
  | 'farewell'

export const ROLES = ['Past', 'Present', 'Future'] as const
