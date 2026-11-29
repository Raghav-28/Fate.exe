import { motion, useReducedMotion } from 'motion/react'
import type { BhagyankResult } from '../../features/numerology/utils/calculateBhagyank'
import type { MulankResult } from '../../features/numerology/utils/calculateMulank'
import type { BirthDateParts } from '../../features/numerology/utils/types'

function digitsLine(parts: BirthDateParts): string {
  const dd = String(parts.day).padStart(2, '0')
  const mm = String(parts.month).padStart(2, '0')
  return `${dd.split('').join(' + ')} + ${mm.split('').join(' + ')} + ${String(parts.year).split('').join(' + ')}`
}

export function NumberReveal({
  parts,
  mulank,
  bhagyank,
  onContinue,
  onBack,
}: {
  parts: BirthDateParts
  mulank: MulankResult
  bhagyank: BhagyankResult
  onContinue: () => void
  onBack: () => void
}) {
  const reduced = useReducedMotion() ?? false
  const item = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
    : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 } }

  return (
    <motion.section className="numerology-scene numerology-reveal" exit={{ opacity: 0 }}>
      <motion.div className="numerology-number-card" {...item} transition={{ delay: reduced ? 0 : 0.1 }}>
        <p className="landing-kicker">Your Mulank</p>
        <p className="numerology-big-number">{mulank.value}</p>
        <p className="numerology-calc">
          {mulank.day > 9 ? `${String(mulank.day).split('').join(' + ')} = ${mulank.steps[0]?.sum ?? mulank.day}` : String(mulank.day)}
          {mulank.steps.length > 1 ? ` → ${mulank.steps.map((s) => `${s.digits.join(' + ')} = ${s.sum}`).slice(1).join(' → ')}` : ''}
          {mulank.day > 9 ? ` → ${mulank.value}` : ''}
        </p>
        <p className="numerology-muted">Birth / Driver Number — derived from your birth day.</p>
      </motion.div>

      <motion.div className="numerology-number-card" {...item} transition={{ delay: reduced ? 0 : 0.45 }}>
        <p className="landing-kicker">Your Bhagyank</p>
        <p className="numerology-big-number">{bhagyank.value}</p>
        <p className="numerology-calc">
          {digitsLine(parts)} = {bhagyank.sum}
          {bhagyank.steps.map((s) => ` → ${s.digits.join(' + ')} = ${s.sum}`).join('')}
          {bhagyank.sum !== bhagyank.value ? ` → ${bhagyank.value}` : ''}
        </p>
        <p className="numerology-muted">Destiny / Conductor Number — derived from your full date of birth.</p>
      </motion.div>

      <div className="numerology-actions">
        <button type="button" className="ritual" onClick={onContinue}>See your grid</button>
        <button type="button" className="ritual ritual-quiet" onClick={onBack}>Back</button>
      </div>
    </motion.section>
  )
}
