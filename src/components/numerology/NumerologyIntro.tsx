import { motion, useReducedMotion } from 'motion/react'

export function NumerologyIntro({ onStart }: { onStart: () => void }) {
  const reduced = useReducedMotion() ?? false
  const fade = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
    : { initial: { opacity: 0, y: 14, filter: 'blur(6px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' } }

  return (
    <motion.section className="numerology-scene" {...fade} exit={{ opacity: 0 }}>
      <p className="landing-kicker">A different way to explore</p>
      <h1 className="landing-title">Your numbers<br />hold a story</h1>
      <p className="landing-copy">Discover what your birth date has to say through the ancient art of numerology.</p>
      <button type="button" className="ritual" onClick={onStart}>Start calculation</button>
      <p className="numerology-disclaimer">For entertainment &amp; self-reflection.</p>
    </motion.section>
  )
}
