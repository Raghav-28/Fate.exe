import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { cardLine, displayKeywords } from '../lib/reading'
import { ROLES, type TarotCard } from '../types'

export function SpreadScene({
  cards,
  onContinue,
}: {
  cards: TarotCard[]
  onContinue: () => void
}) {
  const reduced = useReducedMotion() ?? false
  const [index, setIndex] = useState(0)
  const [rolesOn, setRolesOn] = useState(reduced)
  const [width, setWidth] = useState(() => window.innerWidth)

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (reduced) return
    const timer = window.setTimeout(() => setRolesOn(true), 1100)
    return () => window.clearTimeout(timer)
  }, [reduced])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') setIndex((value) => Math.min(2, value + 1))
      if (event.key === 'ArrowLeft') setIndex((value) => Math.max(0, value - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const dragged = useRef(false)
  const card = cards[index]
  const gap = width < 760 ? Math.min(156, width * 0.4) : 228
  const focused = card

  return (
    <motion.section
      className="spread-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0.2 : 0.55 }}
    >
      <div
        className="spread-stage"
        onPointerDown={(event) => {
          const start = event.clientX
          dragged.current = false
          const move = (next: PointerEvent) => {
            const delta = next.clientX - start
            if (Math.abs(delta) < 56) return
            dragged.current = true
            setIndex((value) => (delta < 0 ? Math.min(2, value + 1) : Math.max(0, value - 1)))
            window.removeEventListener('pointermove', move)
          }
          const up = () => {
            window.removeEventListener('pointermove', move)
            window.removeEventListener('pointerup', up)
          }
          window.addEventListener('pointermove', move)
          window.addEventListener('pointerup', up)
        }}
      >
        {cards.map((item, itemIndex) => {
          const delta = itemIndex - index
          return (
            <motion.button
              key={item.id}
              type="button"
              className="spread-card"
              aria-current={delta === 0 ? 'true' : undefined}
              aria-label={`${rolesOn ? ROLES[itemIndex] : `Card ${itemIndex + 1}`}: ${item.name}`}
              onClick={() => {
                if (dragged.current) {
                  dragged.current = false
                  return
                }
                setIndex(itemIndex)
              }}
              animate={{
                x: delta * gap,
                scale: delta === 0 ? 1 : 0.78,
                opacity: delta === 0 ? 1 : 0.4,
              }}
              transition={{ duration: reduced ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ zIndex: delta === 0 ? 3 : 1 }}
            >
              <img src={item.image} alt="" draggable={false} />
              <AnimatePresence mode="wait">
                <motion.span
                  key={rolesOn ? 'role' : 'num'}
                  className="spread-role"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: delta === 0 ? 1 : 0.45, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  {rolesOn ? ROLES[itemIndex] : `Card ${itemIndex + 1}`}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          )
        })}
      </div>

      {focused && (
        <div className="spread-detail">
          <p className="sr-only" aria-live="polite">
            {rolesOn ? ROLES[index] : `Card ${index + 1}`}. {focused.name}. {focused.upright.short}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={focused.id}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0.15 : 0.35 }}
            >
              <p className="card-kind">{cardLine(focused)}</p>
              <h2 className="spread-name">{focused.name}</h2>
              <p className="keywords">
                {displayKeywords(focused).map((word) => (
                  <span key={word}>{word}</span>
                ))}
              </p>
              <p className="spoken">{focused.upright.short}</p>
            </motion.div>
          </AnimatePresence>
          <div className="spread-nav">
            <button type="button" className="text-button" onClick={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0}>
              Previous
            </button>
            <span className="dots" aria-hidden="true">
              {cards.map((item, dot) => (
                <i key={item.id} className={dot === index ? 'is-on' : ''} />
              ))}
            </span>
            <button type="button" className="text-button" onClick={() => setIndex((value) => Math.min(2, value + 1))} disabled={index === 2}>
              Next
            </button>
          </div>
          <button type="button" className="ritual" onClick={onContinue}>
            See the reading
          </button>
        </div>
      )}
    </motion.section>
  )
}
