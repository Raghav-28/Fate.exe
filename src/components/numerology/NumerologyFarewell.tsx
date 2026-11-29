import { motion, useReducedMotion } from 'motion/react'

export function NumerologyFarewell({ onRestart }: { onRestart: () => void }) {
  const reduced = useReducedMotion() ?? false
  return (
    <motion.section className="numerology-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.p className="landing-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduced ? 0 : 0.1 }}>Fate.exe</motion.p>
      <motion.h1 className="numerology-heading" initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduced ? 0 : 0.25 }}>
        The numbers<br />have spoken.
      </motion.h1>
      <motion.p className="landing-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduced ? 0 : 0.5 }}>
        Your numbers offer a perspective. What you do with it is yours to decide.
      </motion.p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduced ? 0 : 0.8 }}>
        <button type="button" className="ritual" onClick={onRestart}>Explore again</button>
      </motion.div>
      <p className="numerology-disclaimer">For entertainment &amp; self-reflection.</p>
    </motion.section>
  )
}
