import { motion, useReducedMotion } from 'motion/react'
import { HistoryNote } from './HistoryNote'

const fade = {
  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

export function WelcomeScene({ onBegin, history }: { onBegin: () => void; history: string[] }) {
  const reduced = useReducedMotion() ?? false
  const step = reduced ? 0.05 : 0.45

  return (
    <motion.section
      className="welcome"
      exit={{
        opacity: 0,
        y: reduced ? 0 : -42,
        transition: { duration: reduced ? 0.2 : 0.75, ease: [0.4, 0, 1, 1] },
      }}
    >
      <div className="silhouettes" aria-hidden="true">
        <img src="/cards/card-back.svg" alt="" className="sil sil-a" />
        <img src="/cards/card-back.svg" alt="" className="sil sil-b" />
        <img src="/cards/card-back.svg" alt="" className="sil sil-c" />
      </div>
      <svg className="ring" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="48.5" />
      </svg>
      <div className="welcome-copyblock">
        <motion.h1
          className="welcome-title"
          initial={reduced ? { opacity: 0 } : fade.hidden}
          animate={reduced ? { opacity: 1 } : fade.show}
          transition={{ duration: reduced ? 0.2 : 1.05, delay: step, ease: [0.22, 1, 0.36, 1] }}
        >
          The cards
          <br />
          are waiting
        </motion.h1>
        <motion.p
          className="welcome-text"
          initial={reduced ? { opacity: 0 } : fade.hidden}
          animate={reduced ? { opacity: 1 } : fade.show}
          transition={{ duration: reduced ? 0.2 : 0.9, delay: step * 2.1, ease: [0.22, 1, 0.36, 1] }}
        >
          A reading is not about knowing the future.
          <br />
          It is about listening to what you already know.
        </motion.p>
        <motion.button
          type="button"
          className="ritual"
          onClick={onBegin}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0.2 : 0.7, delay: reduced ? 0.1 : 1.45 }}
        >
          Begin reading
        </motion.button>
        <motion.p
          className="welcome-meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0.2 : 0.7, delay: reduced ? 0.1 : 1.65 }}
        >
          A full 78-card Rider–Waite deck
        </motion.p>
        <HistoryNote names={history} />
      </div>
    </motion.section>
  )
}
