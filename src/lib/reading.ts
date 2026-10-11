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

function lowerFirst(sentence: string): string {
  if (!sentence) return sentence
  return sentence.charAt(0).toLowerCase() + sentence.slice(1)
}

export function weaveReading(cards: TarotCard[]): string {
  const [past, present, future] = cards
  if (!past || !present || !future) return ''

  const from = past.keywords[0] ?? 'what has been'
  const through = present.keywords[0] ?? 'what is here'
  const toward = future.keywords[0] ?? 'what is opening'

  return `Your cards suggest a passage from ${from}, through ${through}, toward ${toward}. ${past.name} remembers: ${lowerFirst(past.upright.short)} ${present.name} answers from where you stand: ${lowerFirst(present.upright.short)} ${future.name} leaves this with you: ${lowerFirst(future.upright.short)}`
}

export function readingShareText(cards: TarotCard[], story: string): string {
  const roles = ['Past', 'Present', 'Future']
  const lines = cards.map((card, index) => `${roles[index]} — ${card.name}`)
  return [...lines, '', story, '', 'For entertainment & reflection.'].join('\n')
}
