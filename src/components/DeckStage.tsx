import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { cardLine, displayKeywords } from '../lib/reading'
import {
  entrance,
  focusPlacement,
  gridSlots,
  orbitPoint,
  type Slot,
} from '../lib/layout'
import { playSound } from '../lib/sound'
import type { Scene, TarotCard } from '../types'

interface Intro {
  from: { x: number; y: number; r: number; scale: number }
  orbit: { x: number; y: number }
  slot: Slot
}

function cn(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function DeckStage({
  scene,
  cards,
  current,
  pickedCount,
  revealedIds,
  onReady,
  onChoose,
  onMeaning,
  onContinue,
}: {
  scene: Scene
  cards: TarotCard[]
  current: TarotCard | null
  pickedCount: number
  revealedIds: string[]
  onReady: () => void
  onChoose: (id: string) => void
  onMeaning: () => void
  onContinue: () => void
}) {
  const reduced = useReducedMotion() ?? false
  const stageRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const onReadyRef = useRef(onReady)
  const onMeaningRef = useRef(onMeaning)
  onReadyRef.current = onReady
  onMeaningRef.current = onMeaning

  const [stage, setStage] = useState({ w: 0, h: 0 })
  const [topReserve, setTopReserve] = useState(128)
  const [frozen, setFrozen] = useState<{ w: number; h: number; top: number } | null>(null)
  const [entered, setEntered] = useState(false)
  const [settling, setSettling] = useState(false)
  const [phase, setPhase] = useState<'travel' | 'turn' | 'shown'>('travel')
  const meaningRef = useRef<HTMLElement>(null)
  const finePointer = useFinePointer()

  useLayoutEffect(() => {
    const element = stageRef.current
    if (!element) return
    const measure = () => {
      const next = { w: element.clientWidth, h: element.clientHeight }
      setStage((prev) => (prev.w === next.w && prev.h === next.h ? prev : next))
      const header = headerRef.current
      if (header) {
        const reserve = Math.ceil(header.offsetTop + header.offsetHeight + 20)
        setTopReserve((prev) => (prev === reserve ? prev : reserve))
      }
      if (scene === 'awakening') {
        const header = headerRef.current
        const top = header ? Math.ceil(header.offsetTop + header.offsetHeight + 20) : topReserve
        setFrozen((prev) => prev ?? { ...next, top })
      }
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [scene])

  useEffect(() => {
    if (!frozen || entered) return
    const stagger = reduced ? 0 : Math.min(0.07, 0.84 / Math.max(1, cards.length - 1))
    const lastDelay = (cards.length - 1) * stagger
    const duration = reduced ? 0.4 : 2.25
    playSound('shuffle')
    const timer = window.setTimeout(() => {
      setEntered(true)
      setSettling(!reduced)
      onReadyRef.current()
    }, (lastDelay + duration) * 1000 + 60)
    return () => window.clearTimeout(timer)
  }, [frozen, entered, reduced, cards.length])

  useEffect(() => {
    if (!settling) return
    const timer = window.setTimeout(() => setSettling(false), 480)
    return () => window.clearTimeout(timer)
  }, [settling])

  useEffect(() => {
    if (!current) return
    setPhase('travel')
    const faster = pickedCount > 0
    const travel = reduced ? 60 : faster ? 560 : 880
    const turn = reduced ? 80 : faster ? 520 : 800
    const turnTimer = window.setTimeout(() => {
      setPhase('turn')
      playSound('flip')
    }, travel)
    const shownTimer = window.setTimeout(() => {
      setPhase('shown')
      onMeaningRef.current()
    }, travel + turn)
    return () => {
      window.clearTimeout(turnTimer)
      window.clearTimeout(shownTimer)
    }
  }, [current, pickedCount, reduced])

  useEffect(() => {
    if (scene === 'meaning') meaningRef.current?.focus()
  }, [scene, current])

  const intro = useMemo(() => {
    if (!frozen) return null
    const slots = gridSlots(cards.length, frozen.w, frozen.h, frozen.top)
    return cards.map((_, index) => {
      const slot = slots[index]
      return {
        from: entrance(index, frozen.w, frozen.h),
        orbit: orbitPoint(index, cards.length, frozen.w, frozen.h, slot.w, slot.h),
        slot,
      } satisfies Intro
    })
  }, [frozen, cards])

  const liveSlots = gridSlots(cards.length, stage.w, stage.h, topReserve)
  const slots = entered ? liveSlots : (intro?.map((item) => item.slot) ?? liveSlots)
  const sample = slots[0]
  const focus = sample ? focusPlacement(stage.w, stage.h, sample.w, sample.h) : null
  const focusing = Boolean(current) && (scene === 'revealing' || scene === 'meaning')
  const step = Math.min(3, pickedCount + (current ? 1 : 0))
  const faster = pickedCount > 0

  return (
    <motion.div
      ref={stageRef}
      className={cn('deck', settling && 'is-settling', focusing && 'is-focusing')}
      exit={{ opacity: 0, transition: { duration: reduced ? 0.2 : 0.45 } }}
    >
      <header ref={headerRef} className={cn('deck-header', scene === 'selecting' && 'is-on')} aria-hidden={scene !== 'selecting'}>
        <h1>Your reading</h1>
        {pickedCount === 0 ? (
          <p>
            Choose three cards.
            <br />
            Don&apos;t think too much. Trust your instinct.
          </p>
        ) : (
          <p>Choose again.</p>
        )}
      </header>

      {step > 0 && (
        <p className="progress" aria-live="polite">
          {step} / 3
        </p>
      )}

      {focusing && current && (
        <motion.img
          key={current.id}
          className="aura-card"
          src={current.image}
          alt=""
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: phase === 'travel' ? 0 : 0.26, scale: 1.16 }}
          transition={{ duration: reduced ? 0.2 : 0.8, delay: reduced ? 0 : 0.15 }}
        />
      )}

      <AnimatePresence>
        {sample &&
          cards.map((card, index) => {
            const slot = slots[index]
            const introCard = intro?.[index]
            if (!slot || !introCard) return null
            const focused = current?.id === card.id && focusing
            return (
              <FlyingCard
                key={card.id}
                card={card}
                index={index}
                total={cards.length}
                slot={slot}
                introCard={introCard}
                entered={entered}
                focused={focused}
                dimmed={focusing && !focused}
                revealedIds={revealedIds}
                focus={focus}
                reduced={reduced}
                faster={faster}
                phase={phase}
                interactive={scene === 'selecting'}
                alive={scene === 'selecting' && !reduced}
                canTilt={finePointer}
                onChoose={onChoose}
              />
            )
          })}
      </AnimatePresence>

      <AnimatePresence>
        {scene === 'meaning' && current && focus && (
          <motion.section
            key={current.id}
            ref={meaningRef}
            className="meaning"
            tabIndex={-1}
            style={{ top: focus.bottom + 10 }}
            aria-label={`${current.name} meaning`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MeaningCopy card={current} faster={faster} reduced={reduced} isLast={pickedCount >= 2} onContinue={onContinue} />
          </motion.section>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function MeaningCopy({
  card,
  faster,
  reduced,
  isLast,
  onContinue,
}: {
  card: TarotCard
  faster: boolean
  reduced: boolean
  isLast: boolean
  onContinue: () => void
}) {
  const keywords = displayKeywords(card, card.keywords.length)
  const rest = card.upright.meaning.slice(card.upright.short.length).trim()
  const gap = reduced ? 0 : faster ? 0.07 : 0.13
  const facets = [
    { label: 'In love', text: card.upright.love },
    { label: 'At work', text: card.upright.career },
    { label: 'With money', text: card.upright.finance },
  ].filter((facet): facet is { label: string; text: string } => Boolean(facet.text))
  const meta = [card.element, card.astrological].filter(Boolean).join(' · ')
  const items = [
    <p key="kind" className="card-kind">{cardLine(card)}</p>,
    <h1 key="name" className="card-name">{card.name}</h1>,
    <p key="words" className="keywords">
      {keywords.map((word) => (
        <span key={word}>{word}</span>
      ))}
    </p>,
    <p key="spoken" className="spoken">{card.upright.short}</p>,
    rest ? <p key="rest" className="meaning-body">{rest}</p> : null,
    facets.length > 0 ? (
      <div key="facets" className="card-facets">
        {facets.map((facet) => (
          <div key={facet.label} className="card-facet">
            <span>{facet.label}</span>
            <p>{facet.text}</p>
          </div>
        ))}
      </div>
    ) : null,
    meta ? (
      <p key="meta" className="correspondence">
        <span className="sr-only">Correspondence. </span>
        {meta}
      </p>
    ) : null,
  ].filter(Boolean)

  return (
    <>
      {items.map((item, index) => (
        <motion.div
          key={index}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: gap * index, duration: reduced ? 0.15 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {item}
        </motion.div>
      ))}
      <motion.button
        type="button"
        className="ritual"
        onClick={onContinue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: gap * (items.length + 0.4), duration: 0.4 }}
      >
        {isLast ? 'Reveal my reading' : 'Continue'}
      </motion.button>
    </>
  )
}

function FlyingCard({
  card,
  index,
  total,
  slot,
  introCard,
  entered,
  focused,
  dimmed,
  revealedIds,
  focus,
  reduced,
  faster,
  phase,
  interactive,
  alive,
  canTilt,
  onChoose,
}: {
  card: TarotCard
  index: number
  total: number
  slot: Slot
  introCard: Intro
  entered: boolean
  focused: boolean
  dimmed: boolean
  revealedIds: string[]
  focus: { x: number; y: number; scale: number; bottom: number } | null
  reduced: boolean
  faster: boolean
  phase: 'travel' | 'turn' | 'shown'
  interactive: boolean
  alive: boolean
  canTilt: boolean
  onChoose: (id: string) => void
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, lift: 0 })
  const target = focused && focus
    ? { x: focus.x, y: focus.y, scale: focus.scale, rotate: 0, opacity: 1 }
    : { x: slot.x, y: slot.y, scale: 1, rotate: 0, opacity: dimmed ? 0.16 : 1 }
  const revealed = revealedIds.includes(card.id) || (focused && phase !== 'travel')

  const introAnimate = reduced
    ? { x: introCard.slot.x, y: introCard.slot.y, rotate: 0, scale: 1, opacity: 1 }
    : {
        x: [introCard.from.x, introCard.orbit.x, introCard.slot.x],
        y: [introCard.from.y, introCard.orbit.y, introCard.slot.y],
        rotate: [introCard.from.r, introCard.from.r * 0.28, 0],
        scale: [introCard.from.scale, 0.9, 1],
        opacity: [0, 1, 1],
      }

  const size = {
    width: slot.w,
    height: slot.h,
    zIndex: focused ? 5 : 2,
    transformOrigin: 'top left',
  } satisfies CSSProperties
  const stagger = reduced ? 0 : Math.min(0.07, 0.84 / Math.max(1, total - 1))

  function onMove(event: MouseEvent<HTMLButtonElement>) {
    if (!canTilt || !alive) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -7, y: px * 8, lift: -8 })
  }

  return (
    <motion.div
      className={cn('card-slot', alive && 'is-alive', dimmed && 'is-dim', focused && 'is-focus')}
      style={{ ...size, animationDelay: `${index * 0.28}s` }}
      initial={
        reduced
          ? { opacity: 0, x: introCard.slot.x, y: introCard.slot.y, scale: 1 }
          : { opacity: 0, x: introCard.from.x, y: introCard.from.y, rotate: introCard.from.r, scale: introCard.from.scale }
      }
      animate={entered ? target : introAnimate}
      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.4 } }}
      transition={
        entered
          ? { duration: reduced ? 0.25 : faster && focused ? 0.62 : focused ? 0.9 : 0.7, ease: [0.22, 1, 0.36, 1] }
          : {
              duration: reduced ? 0.4 : 2.25,
              delay: reduced ? 0 : index * stagger,
              times: reduced ? undefined : [0, 0.55, 1],
              ease: [0.16, 1, 0.3, 1],
            }
      }
    >
      <div className="card-turn">
        <button
          type="button"
          className="card-hit"
          disabled={!interactive}
          aria-hidden={dimmed}
          aria-label={revealed ? `${card.name}. Revealed card.` : `Face-down card. Choose this card. ${index + 1} of ${total}.`}
          onClick={() => onChoose(card.id)}
          onMouseMove={onMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0, lift: 0 })}
          style={{
            transform: alive
              ? `translateY(${tilt.lift}px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
              : undefined,
          }}
        >
          <span className="card-float" style={{ animationDelay: `${index * 0.35}s` }}>
            <span
              className={cn('card-flipper', revealed && 'is-revealed')}
              style={{ transitionDuration: reduced ? '0ms' : faster ? '0.52s' : '0.8s' }}
            >
              <span className="card-face card-face-back">
                <img src="/cards/card-back.svg" alt="" draggable={false} />
              </span>
              <span className="card-face card-face-front">
                <img src={card.image} alt="" draggable={false} />
              </span>
            </span>
          </span>
        </button>
      </div>
    </motion.div>
  )
}

function useFinePointer(): boolean {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const update = () => setFine(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return fine
}
