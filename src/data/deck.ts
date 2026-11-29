import major from './major-arcana.json'
import { firstSentence } from '../lib/reading'
import type { TarotCard } from '../types'

interface RawFace {
  meaning: string
}

interface RawCard {
  id: number
  name: string
  number: number | string
  arcana: string
  suit?: string
  keywords: string[]
  upright: RawFace
  reversed: RawFace
  element?: string
  astrological?: string
}

const IMAGE_BY_ID: Record<number, string> = {
  0: '/cards/the-fool.jpg',
  1: '/cards/the-magician.jpg',
  2: '/cards/the-high-priestess.jpg',
  3: '/cards/the-empress.jpg',
  4: '/cards/the-emperor.jpg',
  5: '/cards/the-hierophant.jpg',
  6: '/cards/the-lovers.jpg',
  7: '/cards/the-chariot.jpg',
  8: '/cards/strength.jpg',
  9: '/cards/the-hermit.jpg',
  10: '/cards/wheel-of-fortune.jpg',
  11: '/cards/justice.jpg',
  12: '/cards/the-hanged-man.jpg',
  13: '/cards/death.jpg',
  14: '/cards/temperance.jpg',
  15: '/cards/the-devil.jpg',
  16: '/cards/the-tower.jpg',
  17: '/cards/the-star.jpg',
  18: '/cards/the-moon.jpg',
  19: '/cards/the-sun.jpg',
  20: '/cards/judgement.jpg',
  21: '/cards/the-world.jpg',
}

export const PROTOTYPE_SIZE = 22

function slug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function normalize(card: RawCard): TarotCard {
  return {
    id: slug(card.name),
    sourceId: card.id,
    name: card.name,
    arcana: card.arcana.toLowerCase() === 'major' ? 'major' : 'minor',
    suit: card.suit ?? null,
    number: Number(card.number),
    image: IMAGE_BY_ID[card.id],
    keywords: card.keywords,
    upright: {
      short: firstSentence(card.upright.meaning),
      meaning: card.upright.meaning,
    },
    reversed: {
      short: firstSentence(card.reversed.meaning),
      meaning: card.reversed.meaning,
    },
    element: card.element ?? null,
    astrological: card.astrological ?? null,
  }
}

export function createDeck(size = PROTOTYPE_SIZE): TarotCard[] {
  return (major.cards as RawCard[])
    .filter((card) => card.id < size && IMAGE_BY_ID[card.id])
    .map(normalize)
}
