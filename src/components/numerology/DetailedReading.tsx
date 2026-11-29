import { motion, useReducedMotion } from 'motion/react'
import type { NumerologyReading } from '../../features/numerology/utils/generateNumerologyReading'
import type { LoShuGridResult } from '../../features/numerology/utils/types'
import { LoShuGrid } from './LoShuGrid'

export function DetailedReading({ reading, grid, onContinue, onBack }: { reading: NumerologyReading; grid: LoShuGridResult; onContinue: () => void; onBack: () => void }) {
  const reduced = useReducedMotion() ?? false
  const block = (delay: number) => reduced ? { initial: { opacity: 0 }, animate: { opacity: 1 } } : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.45 } }

  return (
    <motion.section className="numerology-scene numerology-scroll" exit={{ opacity: 0 }}>
      <div className="numerology-scroll-inner numerology-reading">
        <motion.div {...block(0)}>
          <p className="landing-kicker">Detailed reading</p>
          <h1 className="numerology-heading">What your<br />numbers suggest</h1>
          <p className="numerology-muted">Convention: {reading.conventionLabel}. Numerology is a traditional belief system, not a scientific measurement.</p>
        </motion.div>

        <motion.div className="numerology-reading-grid" {...block(0.05)}>
          <LoShuGrid grid={grid} animate={false} label={reading.conventionLabel} />
          <div className="numerology-reading-copy">
            <section><p className="landing-kicker">Your number pattern</p><p>{reading.patternSummary}. {reading.overall}</p></section>
            <section><p className="landing-kicker">Your Mulank</p><p><strong>{reading.mulank.number}</strong>{reading.mulank.meaning.planet ? ` · ${reading.mulank.meaning.planet}` : ''} — {reading.mulank.meaning.fullDescription}</p></section>
            <section><p className="landing-kicker">Your Bhagyank</p><p><strong>{reading.bhagyank.number}</strong>{reading.bhagyank.meaning.planet ? ` · ${reading.bhagyank.meaning.planet}` : ''} — {reading.bhagyank.meaning.fullDescription}</p></section>
          </div>
        </motion.div>

        <motion.section className="numerology-reading-section" {...block(0.1)}>
          <p className="landing-kicker">Numbers present in your grid</p>
          {reading.present.map((p) => (
            <p key={p.number}><strong>{p.number}</strong>{p.meaning.planet ? ` · ${p.meaning.planet}` : ''}{p.count > 1 ? ` (×${p.count})` : ''} — {p.meaning.fullDescription}</p>
          ))}
        </motion.section>

        <motion.section className="numerology-reading-section" {...block(0.15)}>
          <p className="landing-kicker">Numbers to grow into</p>
          {reading.missing.length ? reading.missing.map((m) => <p key={m.number}><strong>{m.number}</strong>{m.meaning.planet ? ` · ${m.meaning.planet}` : ''} — {m.meaning.fullDescription}</p>) : <p>All numbers 1–9 are present. Focus on balancing the themes that feel most active.</p>}
        </motion.section>

        <motion.section className="numerology-reading-section" {...block(0.2)}>
          <p className="landing-kicker">Your planes</p>
          <div className="numerology-plane-grid">
            {reading.planes.map((plane) => (
              <article key={plane.id} className="numerology-plane-card">
                <p className="numerology-plane-name">{plane.name} <span>{plane.numbers.join('-')}</span></p>
                <p className="numerology-plane-status">{plane.status}</p>
                <p>{plane.interpretation[plane.status]}</p>
              </article>
            ))}
          </div>
        </motion.section>

        <div className="numerology-actions">
          <button type="button" className="ritual" onClick={onContinue}>Share reading</button>
          <button type="button" className="ritual ritual-quiet" onClick={onBack}>Back</button>
        </div>
      </div>
    </motion.section>
  )
}
