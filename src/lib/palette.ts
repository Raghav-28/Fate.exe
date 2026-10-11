import type { Palette } from '../types'

export const FALLBACK_PALETTE: Palette = {
  primary: '#1a1730',
  secondary: '#2c241c',
  glow: '#c4a574',
  dark: '#07060b',
}

const cache = new Map<string, Palette>()

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255
  const gn = g / 255
  const bn = b / 255
  const max = Math.max(rn, gn, bn)
  const min = Math.min(rn, gn, bn)
  const lightness = (max + min) / 2
  if (max === min) return [0, 0, lightness]
  const delta = max - min
  const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min)
  let hue = 0
  if (max === rn) hue = (gn - bn) / delta + (gn < bn ? 6 : 0)
  else if (max === gn) hue = (bn - rn) / delta + 2
  else hue = (rn - gn) / delta + 4
  return [hue * 60, saturation, lightness]
}

function hslToHex(h: number, s: number, l: number): string {
  const chroma = (1 - Math.abs(2 * l - 1)) * s
  const sector = h / 60
  const x = chroma * (1 - Math.abs((sector % 2) - 1))
  let r = 0
  let g = 0
  let b = 0
  if (sector < 1) [r, g, b] = [chroma, x, 0]
  else if (sector < 2) [r, g, b] = [x, chroma, 0]
  else if (sector < 3) [r, g, b] = [0, chroma, x]
  else if (sector < 4) [r, g, b] = [0, x, chroma]
  else if (sector < 5) [r, g, b] = [x, 0, chroma]
  else [r, g, b] = [chroma, 0, x]
  const match = l - chroma / 2
  const channel = (value: number) => Math.round((value + match) * 255).toString(16).padStart(2, '0')
  return `#${channel(r)}${channel(g)}${channel(b)}`
}

function paletteFromRgb(r: number, g: number, b: number): Palette {
  const [hue, saturation] = rgbToHsl(r, g, b)
  const s = clamp(saturation, 0.18, 0.46)
  return {
    primary: hslToHex(hue, s, 0.24),
    secondary: hslToHex((hue + 28) % 360, clamp(s * 0.75, 0.12, 0.32), 0.16),
    glow: hslToHex(hue, clamp(s, 0.2, 0.36), 0.76),
    dark: hslToHex(hue, clamp(s * 0.45, 0.05, 0.16), 0.06),
  }
}

export async function extractPalette(src: string): Promise<Palette> {
  const cached = cache.get(src)
  if (cached) return cached

  try {
    const image = new Image()
    image.src = src
    await image.decode()

    const canvas = document.createElement('canvas')
    const width = 36
    const height = Math.max(1, Math.round(width * (image.height / image.width)))
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d', { willReadFrequently: true })
    if (!context) return FALLBACK_PALETTE

    context.drawImage(image, 0, 0, width, height)
    const { data } = context.getImageData(0, 0, width, height)
    const buckets = Array.from({ length: 12 }, () => ({ r: 0, g: 0, b: 0, score: 0, n: 0 }))

    for (let index = 0; index < data.length; index += 4) {
      const red = data[index]
      const green = data[index + 1]
      const blue = data[index + 2]
      const alpha = data[index + 3]
      if (alpha < 200) continue
      const [hue, saturation, lightness] = rgbToHsl(red, green, blue)
      if (lightness > 0.9 || lightness < 0.08 || saturation < 0.16) continue
      const bucket = buckets[Math.floor(hue / 30) % 12]
      bucket.r += red
      bucket.g += green
      bucket.b += blue
      bucket.n += 1
      bucket.score += saturation
    }

    const winner = buckets.reduce((best, bucket) => (bucket.score > best.score ? bucket : best))
    if (winner.n < 6) return FALLBACK_PALETTE

    const palette = paletteFromRgb(winner.r / winner.n, winner.g / winner.n, winner.b / winner.n)
    cache.set(src, palette)
    return palette
  } catch {
    return FALLBACK_PALETTE
  }
}
