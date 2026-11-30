import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { Atmosphere } from '../components/Atmosphere'
import { BrandMark } from '../components/BrandMark'
import { ParticleField } from '../components/ParticleField'
import { SiteNav } from '../components/SiteNav'
import { FALLBACK_PALETTE } from '../lib/palette'

const fade = {
  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

export default function Landing() {
  const reduced = useReducedMotion() ?? false
  const step = reduced ? 0.04 : 0.28

  return (
    <div className="world is-page">
      <Atmosphere palette={FALLBACK_PALETTE} />
      <ParticleField tint={FALLBACK_PALETTE.glow} />
      <div className="veil" />
      <BrandMark />
      <SiteNav />
      <main className="landing">
        <motion.p
          className="landing-kicker"
          initial={reduced ? { opacity: 0 } : fade.hidden}
          animate={reduced ? { opacity: 1 } : fade.show}
          transition={{ duration: reduced ? 0.2 : 0.7, delay: step }}
        >
          Fate.exe
        </motion.p>
        <motion.h1
          className="landing-title"
          initial={reduced ? { opacity: 0 } : fade.hidden}
          animate={reduced ? { opacity: 1 } : fade.show}
          transition={{ duration: reduced ? 0.2 : 0.9, delay: step * 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Choose your
          <br />
          way in
        </motion.h1>
        <motion.p
          className="landing-copy"
          initial={reduced ? { opacity: 0 } : fade.hidden}
          animate={reduced ? { opacity: 1 } : fade.show}
          transition={{ duration: reduced ? 0.2 : 0.8, delay: step * 2.8 }}
        >
          Two quiet rituals. Same atmosphere. Different questions.
        </motion.p>

        <motion.div
          className="landing-choices"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0.2 : 0.7, delay: step * 3.6 }}
        >
          <Link to="/tarot" className="landing-choice">
            <span className="landing-choice-label">Tarot Reading</span>
            <span className="landing-choice-title">The cards are waiting</span>
            <span className="landing-choice-copy">
              A reading is not about knowing the future. It is about listening to what you already know.
            </span>
            <span className="landing-choice-cta">Begin reading</span>
          </Link>

          <Link to="/numerology" className="landing-choice">
            <span className="landing-choice-label">Numerology</span>
            <span className="landing-choice-title">Your numbers hold a story</span>
            <span className="landing-choice-copy">
              Discover what your birth date has to say through the ancient art of numerology.
            </span>
            <span className="landing-choice-cta">Start calculation</span>
            <span className="landing-choice-note">For entertainment & self-reflection.</span>
          </Link>
        </motion.div>
      </main>
    </div>
  )
}
