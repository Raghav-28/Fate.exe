import { motion, useReducedMotion } from 'motion/react'
import type { LoShuGridResult } from '../../features/numerology/utils/types'

export function LoShuGrid({
  grid,
  animate,
  label,
}: {
  grid: LoShuGridResult
  animate: boolean
  label: string
}) {
  const reduced = useReducedMotion() ?? false
  const shouldAnimate = animate && !reduced
  const flat = grid.layout.flat()

  return (
    <div className="loshu-wrap">
      <p className="numerology-grid-label">{label}</p>
      <div className="loshu-grid" role="grid" aria-label="Lo Shu grid">
        {flat.map((number, index) => {
          const count = grid.counts[number]
          return (
            <motion.div
              key={number}
              role="gridcell"
              className={count > 0 ? 'loshu-cell has-value' : 'loshu-cell'}
              aria-label={`Number ${number}, ${count === 0 ? 'missing' : `present ${count} time${count > 1 ? 's' : ''}`}`}
              initial={shouldAnimate ? { opacity: 0, scale: 0.92 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: shouldAnimate ? index * 0.06 : 0, duration: shouldAnimate ? 0.35 : 0 }}
            >
              <span className="loshu-number">{count > 0 ? String(number).repeat(count) : ''}</span>
              <span className="loshu-cell-id" aria-hidden="true">{number}</span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
