import { motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { readingShareText } from '../lib/reading'
import type { TarotCard } from '../types'
import { HistoryNote } from './HistoryNote'

export function FarewellScene({
  cards,
  story,
  history,
  onRestart,
}: {
  cards: TarotCard[]
  story: string
  history: string[]
  onRestart: () => void
}) {
  const reduced = useReducedMotion() ?? false
  const [shareLabel, setShareLabel] = useState('Share reading')
  const delay = reduced ? 0.05 : 0.35

  async function share() {
    const text = readingShareText(cards, story)
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Fate.exe', text })
        setShareLabel('Shared')
        return
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
    }
    try {
      await navigator.clipboard.writeText(text)
      setShareLabel('Copied')
    } catch {
      setShareLabel('Unable to share')
    }
  }

  return (
    <motion.section
      className="farewell-scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0.2 : 0.6 }}
    >
      <motion.div
        className="farewell-cards"
        aria-hidden="true"
        initial={{ opacity: 0.7, scale: 1, y: 10 }}
        animate={{ opacity: reduced ? 0.2 : 0.16, scale: reduced ? 0.9 : 0.7, y: reduced ? 0 : -18 }}
        transition={{ duration: reduced ? 0.3 : 2.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {cards.map((card) => (
          <img key={card.id} src={card.image} alt="" />
        ))}
      </motion.div>
      <div className="farewell-copy">
        <motion.h1
          initial={{ opacity: 0, y: reduced ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.7 }}
        >
          The cards have spoken.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay * 2, duration: 0.7 }}
        >
          What happens next is yours to decide.
        </motion.p>
        <motion.p
          className="farewell-luck"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay * 3, duration: 0.7 }}
        >
          May luck find you. ✦
        </motion.p>
        <motion.div
          className="farewell-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay * 3.6, duration: 0.5 }}
        >
          <button type="button" className="ritual" onClick={onRestart}>
            Read again
          </button>
          <button type="button" className="ritual ritual-quiet" onClick={share}>
            {shareLabel}
          </button>
        </motion.div>
        <HistoryNote names={history} />
        <p className="farewell-note">For entertainment & reflection.</p>
      </div>
    </motion.section>
  )
}
