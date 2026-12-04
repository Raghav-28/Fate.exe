import { describe, expect, it } from 'vitest'
import { createDeck, DECK_SIZE, PROTOTYPE_SIZE, WALL_SIZE } from './deck'

const deck = createDeck()
const imageModules = import.meta.glob('/public/cards/*.jpg')

const SUIT_ELEMENT: Record<string, string> = {
  Wands: 'Fire',
  Cups: 'Water',
  Swords: 'Air',
  Pentacles: 'Earth',
}

describe('tarot deck', () => {
  it('contains the complete 78-card Rider-Waite-Smith deck', () => {
    expect(DECK_SIZE).toBe(78)
    expect(PROTOTYPE_SIZE).toBe(22)
    expect(WALL_SIZE).toBe(25)
    expect(deck).toHaveLength(78)
    expect(deck.filter((card) => card.arcana === 'major')).toHaveLength(22)
    expect(deck.filter((card) => card.arcana === 'minor')).toHaveLength(56)
    expect(new Set(deck.map((card) => card.id)).size).toBe(78)
    expect(new Set(deck.map((card) => card.name)).size).toBe(78)
  })

  it('keeps the prototype slice as the 22 Major Arcana', () => {
    const prototype = createDeck(PROTOTYPE_SIZE)
    expect(prototype).toHaveLength(22)
    expect(prototype.every((card) => card.arcana === 'major')).toBe(true)
  })

  it('has 14 cards in each minor suit with correct numbering', () => {
    for (const suit of Object.keys(SUIT_ELEMENT)) {
      const cards = deck.filter((card) => card.suit === suit)
      expect(cards).toHaveLength(14)
      expect(cards.map((card) => card.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14])
      expect(cards.every((card) => card.arcana === 'minor')).toBe(true)
      expect(cards.every((card) => card.element === SUIT_ELEMENT[suit])).toBe(true)
    }
  })

  it('gives every card rich, displayable text on both faces', () => {
    for (const card of deck) {
      expect(card.keywords.length, card.name).toBeGreaterThanOrEqual(5)
      for (const face of [card.upright, card.reversed]) {
        expect(face.short.length, `${card.name} short`).toBeGreaterThan(0)
        expect(face.meaning.length, `${card.name} meaning`).toBeGreaterThan(90)
        expect(face.love?.length, `${card.name} love`).toBeGreaterThan(50)
        expect(face.career?.length, `${card.name} career`).toBeGreaterThan(50)
        expect(face.finance?.length, `${card.name} finance`).toBeGreaterThan(50)
      }
      expect(card.element, card.name).toBeTruthy()
      expect(card.astrological, card.name).toBeTruthy()
    }
  })

  it('points every card at a real image asset', () => {
    for (const card of deck) {
      expect(card.image.startsWith('/cards/'), card.name).toBe(true)
      expect(imageModules, `${card.name} -> ${card.image}`).toHaveProperty(`/public${card.image}`)
    }
  })

  it('keeps Golden Dawn suit and decan correspondences accurate', () => {
    const byName = new Map(deck.map((card) => [card.name, card]))
    const expectCard = (name: string, element: string, correspondence: string) => {
      const card = byName.get(name)
      expect(card, name).toBeTruthy()
      expect(card?.element, name).toBe(element)
      expect(card?.astrological, name).toBe(correspondence)
    }

    expectCard('Ace of Wands', 'Fire', 'Root of Fire')
    expectCard('Two of Wands', 'Fire', 'Mars in Aries')
    expectCard('Eight of Cups', 'Water', 'Saturn in Pisces')
    expectCard('Queen of Cups', 'Water', 'Water of Water')
    expectCard('Ten of Swords', 'Air', 'Sun in Gemini')
    expectCard('Knight of Swords', 'Air', 'Fire of Air')
    expectCard('Nine of Pentacles', 'Earth', 'Venus in Virgo')
    expectCard('King of Pentacles', 'Earth', 'Air of Earth')
    expectCard('The Magician', 'Air', 'Mercury')
    expectCard('The World', 'Earth', 'Saturn')
  })

  it('names the court cards in the standard order', () => {
    const byName = new Map(deck.map((card) => [card.name, card]))
    expect(byName.get('Page of Wands')?.number).toBe(11)
    expect(byName.get('Page of Wands')?.rank).toBe('Page')
    expect(byName.get('Knight of Cups')?.number).toBe(12)
    expect(byName.get('Queen of Swords')?.number).toBe(13)
    expect(byName.get('King of Pentacles')?.number).toBe(14)
  })
})
