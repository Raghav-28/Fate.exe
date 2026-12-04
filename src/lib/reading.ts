import type { TarotCard } from '../types'

export function firstSentence(text: string): string {
  const match = text.match(/^[\s\S]+?[.!?](?=\s|$)/)
  return (match?.[0] ?? text).trim()
}

export function titleCase(value: string): string {
  return value.replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
}

export function displayKeywords(card: TarotCard, count = 3): string[] {
  return card.keywords.slice(0, count).map(titleCase)
}

export function cardLine(card: TarotCard): string {
  if (card.arcana === 'major') return 'Major Arcana'
  return [card.suit, card.rank].filter(Boolean).map((part) => titleCase(part as string)).join(' · ')
}

function lowerFirst(sentence: string): string {
  if (!sentence) return sentence
  return sentence.charAt(0).toLowerCase() + sentence.slice(1)
}

const SUIT_THEMES: Record<string, string> = {
  Wands: 'action, desire, and the courage to begin',
  Cups: 'feeling, memory, and the people you let close',
  Swords: 'thought, truth, and the stories you tell yourself',
  Pentacles: 'work, money, and the slow building of a life',
}

function closingNote(cards: TarotCard[]): string {
  const suits = cards.map((card) => card.suit).filter((suit): suit is string => Boolean(suit))
  const repeated = suits.find((suit) => suits.filter((value) => value === suit).length >= 2)
  const majors = cards.filter((card) => card.arcana === 'major').length

  if (repeated) {
    return `Two of these cards speak through ${SUIT_THEMES[repeated] ?? 'the same current'}. That is where the reading has the most weight.`
  }
  if (majors >= 2) {
    return 'Two Major Arcana make this feel less like a passing mood and more like a turning point. Move deliberately.'
  }
  if (majors === 1) {
    return 'One Major Arcana anchors the reading: the other two describe the daily weather around a larger change.'
  }
  return 'The cards move between different rooms of your life, asking you to hold them together rather than solve them one at a time.'
}

export function weaveReading(cards: TarotCard[]): string {
  const [past, present, future] = cards
  if (!past || !present || !future) return ''

  const from = past.keywords[0] ?? 'what has been'
  const through = present.keywords[0] ?? 'what is here'
  const toward = future.keywords[0] ?? 'what is opening'

  return `Your cards suggest a passage from ${from}, through ${through}, toward ${toward}. ${past.name} remembers: ${lowerFirst(past.upright.short)} ${present.name} answers from where you stand: ${lowerFirst(present.upright.short)} ${future.name} leaves this with you: ${lowerFirst(future.upright.short)} ${closingNote(cards)}`
}

export function readingShareText(cards: TarotCard[], story: string): string {
  const roles = ['Past', 'Present', 'Future']
  const lines = cards.map((card, index) => `${roles[index]} — ${card.name}`)
  return [...lines, '', story, '', 'For entertainment & reflection.'].join('\n')
}
