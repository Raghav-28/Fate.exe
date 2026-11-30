export interface Slot {
  x: number
  y: number
  w: number
  h: number
}

export interface Placement {
  x: number
  y: number
  scale: number
  bottom: number
}

const CARD_RATIO = 1200 / 720

export function gridSlots(count: number, stageW: number, stageH: number, topReserve = 128): Slot[] {
  if (count <= 0 || stageW < 10 || stageH < 10) return []

  const dense = count > 12
  const narrow = stageW < 760
  const tablet = stageW >= 760 && stageW < 1100
  const gutter = narrow ? 6 : tablet ? 10 : 12
  const padX = narrow ? 8 : tablet ? 20 : 24
  const top = topReserve
  const bottom = narrow ? 6 : 12
  const availW = stageW - padX * 2
  const availH = Math.max(80, stageH - top - bottom)
  const maxCardW = narrow ? 150 : tablet ? 184 : 220

  let cols = Math.min(count, 4)
  let cardW = 0

  if (narrow) {
    // Phones get a fixed 4-across grid (the requested layout). Height is the
    // binding constraint for a 22-card deck, so this is the largest the cards
    // can be while all remaining cards stay visible without scrolling.
    const rows = Math.ceil(count / cols)
    const widthFit = (availW - gutter * (cols - 1)) / cols
    const heightFit = ((availH - gutter * (rows - 1)) / rows) / CARD_RATIO
    cardW = Math.max(1, Math.min(maxCardW, widthFit, heightFit))
  } else {
    // Try every sensible column count and keep the one that makes cards
    // largest, so wide screens use fewer rows and don't shrink the cards.
    const minCols = Math.min(count, dense ? (tablet ? 5 : 6) : count)
    const maxCols = Math.min(count, dense ? (tablet ? 8 : 10) : count)
    cols = minCols

    for (let candidate = minCols; candidate <= maxCols; candidate += 1) {
      const rows = Math.ceil(count / candidate)
      const widthFit = (availW - gutter * (candidate - 1)) / candidate
      const heightFit = ((availH - gutter * (rows - 1)) / rows) / CARD_RATIO
      const fit = Math.min(maxCardW, widthFit, heightFit)
      if (fit > cardW + 0.5) {
        cardW = fit
        cols = candidate
      }
    }
  }

  const rows = Math.ceil(count / cols)
  let cardH = cardW * CARD_RATIO

  if (!Number.isFinite(cardW) || cardW <= 0) {
    // Extremely small viewport fallback: keep cards usable rather than collapsing.
    cardW = Math.max(48, (availW - gutter * (cols - 1)) / cols)
    cardH = cardW * CARD_RATIO
  }

  const totalH = rows * cardH + (rows - 1) * gutter
  const originY = top + Math.max(0, (availH - totalH) / 2)
  const slots: Slot[] = []

  for (let index = 0; index < count; index += 1) {
    const row = Math.floor(index / cols)
    const col = index % cols
    const inRow = row === rows - 1 ? count - row * cols : cols
    const rowW = inRow * cardW + (inRow - 1) * gutter
    const originX = (stageW - rowW) / 2
    slots.push({
      x: originX + col * (cardW + gutter),
      y: originY + row * (cardH + gutter),
      w: cardW,
      h: cardH,
    })
  }

  return slots
}

const ENTRANCES = [
  { fx: -0.28, fy: 0.16, r: -16, depth: false },
  { fx: 1.05, fy: 0.22, r: 12, depth: false },
  { fx: 0.1, fy: -0.4, r: 8, depth: false },
  { fx: 0.62, fy: 1.08, r: -12, depth: false },
  { fx: -0.24, fy: 0.62, r: 15, depth: false },
  { fx: 1.04, fy: 0.55, r: -9, depth: false },
  { fx: 0.4, fy: 0.34, r: 4, depth: true },
  { fx: 0.78, fy: 1.1, r: 13, depth: false },
  { fx: -0.22, fy: 0.36, r: 18, depth: false },
  { fx: 1.1, fy: 0.04, r: -14, depth: false },
  { fx: 0.34, fy: -0.42, r: 6, depth: false },
  { fx: 0.18, fy: 1.12, r: -11, depth: true },
]

export function entrance(
  index: number,
  stageW: number,
  stageH: number,
): { x: number; y: number; r: number; scale: number } {
  const preset = ENTRANCES[index % ENTRANCES.length]
  return {
    x: preset.fx * stageW,
    y: preset.fy * stageH,
    r: preset.r,
    scale: preset.depth ? 0.4 : 0.68,
  }
}

export function orbitPoint(
  index: number,
  count: number,
  stageW: number,
  stageH: number,
  cardW: number,
  cardH: number,
): { x: number; y: number } {
  const angle = -Math.PI / 2 + (index / count) * Math.PI * 2
  const rx = Math.min(stageW * 0.18, 200)
  const ry = Math.min(stageH * 0.13, 110)
  return {
    x: stageW / 2 - cardW / 2 + Math.cos(angle) * rx,
    y: stageH / 2 - cardH / 2 + Math.sin(angle) * ry,
  }
}

export function focusPlacement(
  stageW: number,
  stageH: number,
  cardW: number,
  cardH: number,
): Placement {
  const narrow = stageW < 760
  const maxVisualW = narrow ? Math.min(stageW * 0.56, 220) : Math.min(320, stageW * 0.3)
  const maxVisualH = stageH * (narrow ? 0.4 : 0.48)
  const scale = Math.min(maxVisualW / cardW, maxVisualH / cardH)
  const visualH = cardH * scale
  const visualW = cardW * scale
  const y = narrow ? 14 : Math.max(22, stageH * 0.05)
  return {
    x: (stageW - visualW) / 2,
    y,
    scale,
    bottom: y + visualH,
  }
}
