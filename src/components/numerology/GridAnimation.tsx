import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { calculateBhagyank } from '../../features/numerology/utils/calculateBhagyank'
import { calculateMulank } from '../../features/numerology/utils/calculateMulank'
import { extractDateDigits } from '../../features/numerology/utils/extractDateDigits'
import { playSound } from '../../lib/sound'
import type { BirthDateParts, LoShuGridResult } from '../../features/numerology/utils/types'

interface Token {
  id: string
  digit: number
  label: string
  kind: 'dob' | 'core'
}

function buildTokens(parts: BirthDateParts, grid: LoShuGridResult): Token[] {
  const dob = extractDateDigits(parts).map((digit, index) => ({
    id: `dob-${index}-${digit}`,
    digit,
    label: String(digit),
    kind: 'dob' as const,
  }))
  if (grid.convention === 'dob-only') return dob

  const core: Token[] = []
  const bhagyank = calculateBhagyank(parts).value
  core.push({ id: `core-bhagyank-${bhagyank}`, digit: bhagyank, label: `B${bhagyank}`, kind: 'core' })
  if (parts.day >= 10) {
    const mulank = calculateMulank(parts).value
    core.push({ id: `core-mulank-${mulank}`, digit: mulank, label: `M${mulank}`, kind: 'core' })
  }
  return [...dob, ...core]
}

export function GridAnimation({
  parts,
  grid,
  label,
  onContinue,
}: {
  parts: BirthDateParts
  grid: LoShuGridResult
  label: string
  onContinue: () => void
}) {
  const reduced = useReducedMotion() ?? false
  const tokens = useMemo(() => buildTokens(parts, grid), [parts, grid])
  const placeable = useMemo(() => tokens.filter((t) => t.digit !== 0), [tokens])
  const [placed, setPlaced] = useState(reduced ? placeable.length : 0)
  const prevPlaced = useRef(placed)

  useEffect(() => {
    if (reduced) {
      setPlaced(placeable.length)
      return
    }
    setPlaced(0)
    const timers = placeable.map((_, index) =>
      window.setTimeout(() => setPlaced(index + 1), 450 + index * 320),
    )
    return () => timers.forEach(window.clearTimeout)
  }, [placeable, reduced])

  useEffect(() => {
    if (placed > prevPlaced.current) {
      playSound('place')
      if (placed === placeable.length) playSound('complete')
    }
    prevPlaced.current = placed
  }, [placed, placeable.length])

  const placedTokens = placeable.slice(0, placed)
  const activeToken = placeable[placed]
  const settled = placed >= placeable.length

  const cellMap = new Map<number, Token[]>()
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9]) cellMap.set(n, [])
  for (const token of placedTokens) cellMap.get(token.digit)?.push(token)

  const flat = grid.layout.flat()

  return (
    <motion.section className="numerology-scene numerology-grid-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <p className="landing-kicker">Your Lo Shu grid</p>
      <h1 className="numerology-heading">The pattern<br />takes shape</h1>

      <div className="numerology-source" aria-label="Date of birth digits">
        {tokens.map((token) => {
          const placeableIndex = placeable.findIndex((p) => p.id === token.id)
          const isPlaced = token.digit !== 0 && placeableIndex > -1 && placeableIndex < placed
          const isActive = activeToken?.id === token.id
          const isZero = token.digit === 0
          return (
            <span
              key={token.id}
              className={[
                'numerology-source-digit',
                isPlaced ? 'is-placed' : '',
                isActive ? 'is-active' : '',
                isZero ? 'is-zero' : '',
                token.kind === 'core' ? 'is-core' : '',
              ].join(' ')}
            >
              {token.label}
            </span>
          )
        })}
      </div>

      <div className="loshu-wrap">
        <p className="numerology-grid-label">{label}</p>
        <div className="loshu-grid" role="grid" aria-label="Lo Shu grid">
          {flat.map((number) => {
            const cellTokens = cellMap.get(number) ?? []
            return (
              <div
                key={number}
                role="gridcell"
                className={cellTokens.length > 0 ? 'loshu-cell has-value' : 'loshu-cell'}
                aria-label={`Number ${number}, ${cellTokens.length === 0 ? 'missing' : `present ${cellTokens.length} time${cellTokens.length > 1 ? 's' : ''}`}`}
              >
                <span className="loshu-number">
                  {cellTokens.map((token) => (
                    <motion.span
                      key={token.id}
                      className="loshu-glyph"
                      initial={reduced ? false : { opacity: 0, scale: 0.4, y: -18 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {token.digit}
                    </motion.span>
                  ))}
                </span>
                <span className="loshu-cell-id" aria-hidden="true">{number}</span>
              </div>
            )
          })}
        </div>
      </div>

      <p className="numerology-muted">
        Convention: {label}. Zero is ignored; repeated digits appear in the same cell.
        {grid.convention === 'dob-plus-core' ? ' Core numbers are added after DOB digits.' : ''}
      </p>
      <div className="numerology-actions">
        <button type="button" className="ritual" onClick={onContinue} disabled={!settled && !reduced}>
          {settled || reduced ? 'See overview' : 'Placing numbers…'}
        </button>
      </div>
    </motion.section>
  )
}
