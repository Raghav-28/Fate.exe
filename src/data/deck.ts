import major from './major-arcana.json'
import cups from './minor-cups.json'
import pentacles from './minor-pentacles.json'
import swords from './minor-swords.json'
import wands from './minor-wands.json'
import { firstSentence } from '../lib/reading'
import type { TarotCard } from '../types'

interface RawFace {
  meaning: string
  love?: string
  career?: string
  finance?: string
}

interface RawCard {
  id: number
  name: string
  number: number | string
  arcana: string
  suit?: string
  rank?: string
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

const RANK_SLUG: Record<number, string> = {
  1: 'ace',
  2: '02',
  3: '03',
  4: '04',
  5: '05',
  6: '06',
  7: '07',
  8: '08',
  9: '09',
  10: '10',
  11: 'page',
  12: 'knight',
  13: 'queen',
  14: 'king',
}

export const DECK_SIZE = 78
export const PROTOTYPE_SIZE = 22
export const WALL_SIZE = 25

const ALL_CARDS: RawCard[] = [
  ...(major.cards as RawCard[]),
  ...(wands as RawCard[]),
  ...(cups as RawCard[]),
  ...(swords as RawCard[]),
  ...(pentacles as RawCard[]),
].sort((a, b) => a.id - b.id)

function slug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function minorImage(card: RawCard): string {
  const suit = (card.suit ?? '').toLowerCase()
  const rank = RANK_SLUG[Number(card.number)] ?? String(card.number)
  return `/cards/${suit}-${rank}.jpg`
}

function imageFor(card: RawCard): string {
  return IMAGE_BY_ID[card.id] ?? minorImage(card)
}

function face(raw: RawFace) {
  return {
    short: firstSentence(raw.meaning),
    meaning: raw.meaning,
    love: raw.love,
    career: raw.career,
    finance: raw.finance,
  }
}

function normalize(card: RawCard): TarotCard {
  return {
    id: slug(card.name),
    sourceId: card.id,
    name: card.name,
    arcana: card.arcana.toLowerCase() === 'major' ? 'major' : 'minor',
    suit: card.suit ?? null,
    rank: card.rank ?? null,
    number: Number(card.number),
    image: imageFor(card),
    keywords: card.keywords,
    upright: face(card.upright),
    reversed: face(card.reversed),
    element: card.element ?? null,
    astrological: card.astrological ?? null,
  }
}

export function createDeck(size = DECK_SIZE): TarotCard[] {
  return ALL_CARDS.slice(0, size).map(normalize)
}
