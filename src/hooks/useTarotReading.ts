import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createDeck, WALL_SIZE } from '../data/deck'
import { extractPalette, FALLBACK_PALETTE } from '../lib/palette'
import { weaveReading } from '../lib/reading'
import { shuffle } from '../lib/shuffle'
import { playSound, primeAudio } from '../lib/sound'
import type { Palette, Scene, TarotCard } from '../types'

// Each sitting draws a face-down spread from the full 78-card deck. Keeping the
// wall finite preserves the cinematic all-visible grid while letting every card
// in the deck appear across readings.
function drawWall(): TarotCard[] {
  return shuffle(createDeck()).slice(0, WALL_SIZE)
}

export function useTarotReading() {
  const [scene, setScene] = useState<Scene>('welcome')
  const [order, setOrder] = useState<TarotCard[]>(drawWall)
  const [pickedIds, setPickedIds] = useState<string[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [seenIds, setSeenIds] = useState<string[]>([])
  const [palette, setPalette] = useState<Palette>(FALLBACK_PALETTE)

  const sceneRef = useRef(scene)
  const pickedRef = useRef(pickedIds)
  const activeRef = useRef(activeId)
  sceneRef.current = scene
  pickedRef.current = pickedIds
  activeRef.current = activeId

  const available = useMemo(
    () => order.filter((card) => !pickedIds.includes(card.id)),
    [order, pickedIds],
  )
  const selected = useMemo(
    () =>
      pickedIds
        .map((id) => order.find((card) => card.id === id))
        .filter((card): card is TarotCard => Boolean(card)),
    [order, pickedIds],
  )
  const current = useMemo(
    () => order.find((card) => card.id === activeId) ?? null,
    [order, activeId],
  )
  const story = selected.length === 3 ? weaveReading(selected) : ''
  const history = useMemo(
    () => seenIds.map((id) => order.find((card) => card.id === id)?.name ?? id),
    [seenIds, order],
  )

  useEffect(() => {
    for (const card of order) {
      const image = new Image()
      image.src = card.image
    }
  }, [order])

  useEffect(() => {
    if (!current) return
    let cancelled = false
    extractPalette(current.image).then((next) => {
      if (!cancelled) setPalette(next)
    })
    return () => {
      cancelled = true
    }
  }, [current])

  const begin = useCallback(() => {
    if (sceneRef.current !== 'welcome') return
    primeAudio()
    playSound('click')
    setScene('awakening')
  }, [])

  const deckReady = useCallback(() => {
    setScene((value) => (value === 'awakening' ? 'selecting' : value))
  }, [])

  const choose = useCallback((id: string) => {
    if (sceneRef.current !== 'selecting') return
    if (pickedRef.current.includes(id) || pickedRef.current.length >= 3) return
    playSound('select')
    setActiveId(id)
    setScene('revealing')
  }, [])

  const showMeaning = useCallback(() => {
    if (sceneRef.current !== 'revealing') return
    setScene('meaning')
  }, [])

  const continueReading = useCallback(() => {
    if (sceneRef.current !== 'meaning') return
    const id = activeRef.current
    if (!id) return
    const next = pickedRef.current.includes(id) ? pickedRef.current : [...pickedRef.current, id]
    setPickedIds(next)
    setActiveId(null)
    playSound('click')
    if (next.length >= 3) {
      setScene('spread')
      return
    }
    setScene('selecting')
  }, [])

  const openSummary = useCallback(() => {
    playSound('click')
    setScene('summary')
  }, [])

  const openFarewell = useCallback(() => {
    playSound('click')
    setPalette(FALLBACK_PALETTE)
    setScene('farewell')
  }, [])

  const restart = useCallback(() => {
    setSeenIds((prev) => [...new Set([...prev, ...pickedRef.current])])
    setOrder(drawWall())
    setPickedIds([])
    setActiveId(null)
    setPalette(FALLBACK_PALETTE)
    setScene('welcome')
  }, [])

  return {
    scene,
    available,
    selected,
    current,
    palette,
    story,
    history,
    pickedIds,
    pickedCount: pickedIds.length,
    begin,
    deckReady,
    choose,
    showMeaning,
    continueReading,
    openSummary,
    openFarewell,
    restart,
  }
}
