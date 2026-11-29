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
  const cols = stageW < 760 ? 3 : stageW < 1100 || !dense ? 4 : 5
  const rows = Math.ceil(count / cols)
  const gutter = stageW < 760 ? (dense ? 8 : 10) : dense ? 12 : 16
  const padX = stageW < 760 ? 16 : dense ? 24 : 36
  const top = topReserve
  const bottom = dense ? 10 : 20
  const availW = stageW - padX * 2
  const availH = Math.max(80, stageH - top - bottom)

  let cardW = Math.min(
    stageW < 760 ? 118 : stageW < 1100 ? 146 : 168,
    (availW - gutter * (cols - 1)) / cols,
  )
  let cardH = cardW * CARD_RATIO
  const maxH = (availH - gutter * (rows - 1)) / rows
  if (cardH > maxH) {
    cardH = maxH
    cardW = cardH / CARD_RATIO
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
