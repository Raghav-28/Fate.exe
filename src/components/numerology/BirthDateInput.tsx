import { motion, useReducedMotion } from 'motion/react'

export function BirthDateInput({
  value,
  error,
  onChange,
  onSubmit,
  onBack,
}: {
  value: string
  error?: string
  onChange: (value: string) => void
  onSubmit: () => void
  onBack: () => void
}) {
  const reduced = useReducedMotion() ?? false
  const fade = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
    : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } }

  return (
    <motion.section className="numerology-scene" {...fade} exit={{ opacity: 0 }}>
      <p className="landing-kicker">Date of birth</p>
      <h1 className="numerology-heading">Let's begin with<br />your birth</h1>
      <p className="landing-copy">Every number has a story. Let's discover yours.</p>
      <label className="numerology-field">
        <span>Date of birth</span>
        <input
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          max={new Date().toISOString().slice(0, 10)}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? 'dob-error' : undefined}
        />
      </label>
      {error && <p id="dob-error" className="numerology-error" role="status">{error}</p>}
      <div className="numerology-actions">
        <button type="button" className="ritual" onClick={onSubmit}>Reveal my numbers</button>
        <button type="button" className="ritual ritual-quiet" onClick={onBack}>Back</button>
      </div>
      <p className="numerology-disclaimer">Calculated in your browser. Your date of birth is not stored or sent anywhere.</p>
    </motion.section>
  )
}
