import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { NumerologyReading } from '../../features/numerology/utils/generateNumerologyReading'
import type { LoShuGridResult } from '../../features/numerology/utils/types'

async function renderShareCard(grid: LoShuGridResult, reading: NumerologyReading): Promise<Blob> {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')

  ctx.fillStyle = '#0c0b10'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.strokeStyle = 'rgba(185,154,107,0.35)'
  ctx.strokeRect(48, 48, 984, 1254)
  ctx.fillStyle = '#b99a6b'
  ctx.font = '500 28px Georgia, serif'
  ctx.fillText('FATE.EXE', 88, 110)
  ctx.fillStyle = '#f1e8d8'
  ctx.font = '500 72px Georgia, serif'
  ctx.fillText('NUMEROLOGY', 88, 200)
  ctx.font = '400 30px Arial, sans-serif'
  ctx.fillStyle = '#a59da0'
  ctx.fillText(`Mulank ${reading.mulank.number}   ·   Bhagyank ${reading.bhagyank.number}`, 88, 250)
  ctx.fillText(reading.conventionLabel, 88, 290)

  const size = 220
  const startX = 430
  const startY = 360
  const cells = grid.layout.flat()
  cells.forEach((num, i) => {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = startX + col * size
    const y = startY + row * size
    ctx.strokeStyle = 'rgba(185,154,107,0.45)'
    ctx.strokeRect(x, y, size, size)
    const count = grid.counts[num]
    ctx.fillStyle = count > 0 ? '#f1e8d8' : 'rgba(241,232,216,0.15)'
    ctx.font = '500 64px Georgia, serif'
    const text = count > 0 ? String(num).repeat(count) : '·'
    const m = ctx.measureText(text)
    ctx.fillText(text, x + (size - m.width) / 2, y + 128)
    ctx.fillStyle = 'rgba(241,232,216,0.3)'
    ctx.font = '24px Arial, sans-serif'
    ctx.fillText(String(num), x + size - 34, y + size - 18)
  })

  ctx.fillStyle = '#f1e8d8'
  ctx.font = '400 34px Arial, sans-serif'
  const lines = [reading.overall, `Present: ${grid.presentNumbers.join(', ') || 'None'}`, `Missing: ${grid.missingNumbers.join(', ') || 'None'}`]
  let y = 1085
  for (const line of lines) {
    const words = line.split(' ')
    let current = ''
    for (const word of words) {
      const test = current ? `${current} ${word}` : word
      if (ctx.measureText(test).width > 900 && current) {
        ctx.fillText(current, 88, y)
        y += 44
        current = word
      } else current = test
    }
    if (current) { ctx.fillText(current, 88, y); y += 44 }
    y += 8
  }
  ctx.fillStyle = '#a59da0'
  ctx.font = '24px Arial, sans-serif'
  ctx.fillText('For entertainment & self-reflection', 88, 1270)

  return await new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Unable to render image')), 'image/png'))
}

export function NumerologyShare({ grid, reading, onContinue, onBack }: { grid: LoShuGridResult; reading: NumerologyReading; onContinue: () => void; onBack: () => void }) {
  useReducedMotion()
  const [status, setStatus] = useState('')
  const busy = useRef(false)

  async function download() {
    if (busy.current) return
    busy.current = true
    setStatus('')
    try {
      const blob = await renderShareCard(grid, reading)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'fate-exe-numerology.png'
      a.click()
      URL.revokeObjectURL(url)
      setStatus('Image downloaded.')
    } catch {
      setStatus('Unable to create image.')
    } finally { busy.current = false }
  }

  async function share() {
    if (busy.current) return
    busy.current = true
    setStatus('')
    try {
      const blob = await renderShareCard(grid, reading)
      const file = new File([blob], 'fate-exe-numerology.png', { type: 'image/png' })
      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        await navigator.share({ files: [file], title: 'Fate.exe Numerology', text: 'For entertainment & self-reflection' })
        setStatus('Shared.')
      } else {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'fate-exe-numerology.png'
        a.click()
        URL.revokeObjectURL(url)
        setStatus('Share not available; image downloaded instead.')
      }
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') setStatus('')
      else setStatus('Unable to share.')
    } finally { busy.current = false }
  }

  return (
    <motion.section className="numerology-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <p className="landing-kicker">Shareable result</p>
      <h1 className="numerology-heading">Keep this<br />reading</h1>
      <p className="landing-copy">Download a share card with your Mulank, Bhagyank, grid, and a short reflection. Your date of birth is never included.</p>
      <div className="numerology-actions">
        <button type="button" className="ritual" onClick={download}>Download image</button>
        <button type="button" className="ritual ritual-quiet" onClick={share}>Share</button>
      </div>
      {status && <p className="numerology-muted" role="status">{status}</p>}
      <div className="numerology-actions">
        <button type="button" className="ritual ritual-quiet" onClick={onContinue}>Continue</button>
        <button type="button" className="ritual ritual-quiet" onClick={onBack}>Back</button>
      </div>
    </motion.section>
  )
}
