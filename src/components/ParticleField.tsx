import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

interface Particle {
  x: number
  y: number
  r: number
  speed: number
  alpha: number
}

export function ParticleField({ tint }: { tint: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion() ?? false
  const tintRef = useRef(tint)
  tintRef.current = tint

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const count = reduced ? 16 : 40
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.2 + 0.3,
      speed: Math.random() * 6 + 2,
      alpha: Math.random() * 0.28 + 0.05,
    }))

    let frame = 0
    let last = performance.now()

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      context.clearRect(0, 0, canvas.width, canvas.height)
      for (const particle of particles) {
        if (!reduced) {
          particle.y -= (particle.speed * dt) / canvas.height
          if (particle.y < -0.02) particle.y = 1.02
        }
        context.beginPath()
        context.fillStyle = tintRef.current
        context.globalAlpha = particle.alpha
        context.arc(particle.x * canvas.width, particle.y * canvas.height, particle.r, 0, Math.PI * 2)
        context.fill()
      }
      context.globalAlpha = 1
      if (!reduced) frame = requestAnimationFrame(draw)
    }

    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />
}
