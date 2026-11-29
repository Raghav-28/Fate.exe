import { motion, useReducedMotion } from 'motion/react'
import type { NumerologyReading } from '../../features/numerology/utils/generateNumerologyReading'
import type { BhagyankResult } from '../../features/numerology/utils/calculateBhagyank'
import type { MulankResult } from '../../features/numerology/utils/calculateMulank'
import type { LoShuGridResult, NumerologyConvention } from '../../features/numerology/utils/types'
import { LoShuGrid } from './LoShuGrid'

export function GridOverview({
  grid,
  reading,
  mulank,
  bhagyank,
  convention,
  onConventionChange,
  onContinue,
  onBack,
}: {
  grid: LoShuGridResult
  reading: NumerologyReading
  mulank: MulankResult
  bhagyank: BhagyankResult
  convention: NumerologyConvention
  onConventionChange: (c: NumerologyConvention) => void
  onContinue: () => void
  onBack: () => void
}) {
  const reduced = useReducedMotion() ?? false
  const anim = reduced ? { initial: { opacity: 0 }, animate: { opacity: 1 } } : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } }

  return (
    <motion.section className="numerology-scene numerology-overview" {...anim} exit={{ opacity: 0 }}>
      <div className="numerology-overview-grid">
        <LoShuGrid grid={grid} animate={false} label={reading.conventionLabel} />
        <div className="numerology-overview-copy">
          <p className="landing-kicker">Grid overview</p>
          <div className="numerology-toggle" role="radiogroup" aria-label="Grid convention">
            <label className={convention === 'dob-only' ? 'is-on' : ''}>
              <input type="radio" name="convention" checked={convention === 'dob-only'} onChange={() => onConventionChange('dob-only')} />
              DOB digits only
            </label>
            <label className={convention === 'dob-plus-core' ? 'is-on' : ''}>
              <input type="radio" name="convention" checked={convention === 'dob-plus-core'} onChange={() => onConventionChange('dob-plus-core')} />
              DOB digits + core numbers
            </label>
          </div>
          <p className="numerology-muted">Convention: <strong>{reading.conventionLabel}</strong>. {convention === 'dob-plus-core' ? 'Bhagyank is added; Mulank is added only when the birth day has two digits.' : 'Only non-zero digits from DDMMYYYY are placed in the grid.'}</p>
          <dl className="numerology-stats">
            <div><dt>Present</dt><dd>{grid.presentNumbers.join(', ') || 'None'}</dd></div>
            <div><dt>Missing</dt><dd>{grid.missingNumbers.join(', ') || 'None'}</dd></div>
            <div><dt>Repeated</dt><dd>{grid.repeatedNumbers.map((r) => `${r.number}×${r.count}`).join(', ') || 'None'}</dd></div>
            <div><dt>Mulank / Bhagyank</dt><dd>{mulank.value} / {bhagyank.value}</dd></div>
          </dl>
        </div>
      </div>
      <div className="numerology-actions">
        <button type="button" className="ritual" onClick={onContinue}>Read insights</button>
        <button type="button" className="ritual ritual-quiet" onClick={onBack}>Back</button>
      </div>
    </motion.section>
  )
}
