import { motion, useReducedMotion } from 'motion/react'
import type { NumerologyReading } from '../../features/numerology/utils/generateNumerologyReading'

function NumberPill({ n, count, planet }: { n: number; count?: number; planet?: string }) {
  return (
    <div className="num-pill">
      <span className="num-pill-value">{n}{count && count > 1 ? <small>×{count}</small> : null}</span>
      {planet && <span className="num-pill-planet">{planet}</span>}
    </div>
  )
}

export function NumerologyInsights({ reading, onContinue, onBack }: { reading: NumerologyReading; onContinue: () => void; onBack: () => void }) {
  const reduced = useReducedMotion() ?? false
  const anim = (delay: number) =>
    reduced
      ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
      : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.45 } }

  return (
    <motion.section className="numerology-scene numerology-scroll" exit={{ opacity: 0 }}>
      <div className="numerology-scroll-inner numerology-insights">
        <motion.div {...anim(0)} className="numerology-insights-head">
          <p className="landing-kicker">Personal insights</p>
          <h1 className="numerology-heading">Your number<br />pattern</h1>
          <p className="landing-copy numerology-insights-lead">{reading.overall}</p>
        </motion.div>

        <motion.div className="numerology-core-cards" {...anim(0.08)}>
          <article className="numerology-core-card">
            <p className="landing-kicker">Mulank · Driver</p>
            <div className="numerology-core-top">
              <span className="numerology-core-num">{reading.mulank.number}</span>
              <span className="numerology-core-planet">{reading.mulank.meaning.planet}</span>
            </div>
            <p>{reading.mulank.meaning.shortDescription}</p>
          </article>
          <article className="numerology-core-card">
            <p className="landing-kicker">Bhagyank · Destiny</p>
            <div className="numerology-core-top">
              <span className="numerology-core-num">{reading.bhagyank.number}</span>
              <span className="numerology-core-planet">{reading.bhagyank.meaning.planet}</span>
            </div>
            <p>{reading.bhagyank.meaning.shortDescription}</p>
          </article>
        </motion.div>

        <div className="numerology-balance-grid">
          <motion.section className="numerology-balance-card" {...anim(0.14)}>
            <p className="landing-kicker">Where you excel</p>
            <p className="numerology-balance-sub">Numbers present in your grid and the strengths they may reflect.</p>
            <div className="numerology-present-list">
              {reading.present.map((p) => (
                <article key={p.number} className="numerology-present-item">
                  <NumberPill n={p.number} count={p.count} planet={p.meaning.planet} />
                  <div>
                    <p className="numerology-present-title">{p.meaning.title}{p.count > 1 ? <span className="numerology-tag">repeated</span> : null}</p>
                    <p className="numerology-insight-text">{p.meaning.shortDescription}</p>
                    <p className="numerology-theme-line"><span>Strengths</span> {p.meaning.strengthThemes.join(' · ')}</p>
                  </div>
                </article>
              ))}
            </div>
          </motion.section>

          <motion.section className="numerology-balance-card" {...anim(0.2)}>
            <p className="landing-kicker">Where to grow</p>
            <p className="numerology-balance-sub">Numbers missing from your grid — not flaws, but areas you can consciously develop.</p>
            <div className="numerology-present-list">
              {reading.missing.length ? reading.missing.map((m) => (
                <article key={m.number} className="numerology-present-item is-missing">
                  <NumberPill n={m.number} planet={m.meaning.planet} />
                  <div>
                    <p className="numerology-present-title">{m.meaning.title}<span className="numerology-tag numerology-tag-muted">missing</span></p>
                    <p className="numerology-insight-text">{m.meaning.shortDescription}</p>
                    <p className="numerology-theme-line"><span>Explore</span> {m.meaning.reflectionThemes.join(' · ')}</p>
                  </div>
                </article>
              )) : <p className="numerology-insight-text">All numbers 1–9 are present in your grid. Your growth focus may be in balancing how strongly each theme shows up.</p>}
            </div>
          </motion.section>
        </div>

        {reading.repeated.length > 0 && (
          <motion.section className="numerology-balance-card numerology-balance-card-wide" {...anim(0.26)}>
            <p className="landing-kicker">Amplified energy</p>
            <p className="numerology-balance-sub">Repeated numbers can feel louder in your pattern — a strength to use with awareness.</p>
            <div className="numerology-repeat-row">
              {reading.repeated.map((r) => (
                <div key={r.number} className="numerology-repeat-chip">
                  <strong>{r.number}</strong> × {r.count} <span>{r.meaning.planet}</span>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        <motion.div className="numerology-actions" {...anim(0.3)}>
          <button type="button" className="ritual" onClick={onContinue}>Detailed reading</button>
          <button type="button" className="ritual ritual-quiet" onClick={onBack}>Back</button>
        </motion.div>
      </div>
    </motion.section>
  )
}
