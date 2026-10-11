import { motion, useReducedMotion } from 'motion/react'
import type { TarotCard } from '../types'

export function SummaryScene({
  cards,
  story,
  onContinue,
}: {
  cards: TarotCard[]
  story: string
  onContinue: () => void
}) {
  const reduced = useReducedMotion() ?? false

  return (
    <motion.section
      className="summary-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0.2 : 0.55 }}
    >
      <div className="summary-row">
        {cards.map((card, index) => (
          <motion.figure
            key={card.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : 0.12 * index, duration: 0.5 }}
          >
            <img src={card.image} alt={card.name} />
            <figcaption>{card.name}</figcaption>
          </motion.figure>
        ))}
      </div>
      <motion.h1
        className="summary-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduced ? 0 : 0.35 }}
      >
        The three cards
        <br />
        have spoken
      </motion.h1>
      <motion.p
        className="summary-story"
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduced ? 0.05 : 0.55, duration: 0.6 }}
      >
        {story}
      </motion.p>
      <motion.button
        type="button"
        className="ritual"
        onClick={onContinue}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduced ? 0.1 : 0.85 }}
      >
        Continue
      </motion.button>
    </motion.section>
  )
}
