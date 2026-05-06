'use client'

import { useEffect, useRef } from 'react'

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const animRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0, h = 0
    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const count = Math.min(120, Math.floor(window.innerWidth / 14))

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      size: Math.random() * 1.8 + 0.3,
      baseOpacity: Math.random() * 0.4 + 0.05,
      hue: Math.random() * 60 + 250,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
    }))

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', handleMouse)

    let frame = 0
    const animate = () => {
      frame++
      ctx.clearRect(0, 0, w, h)
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.pulse += p.pulseSpeed

        const dx = mx - p.x
        const dy = my - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < 250) {
          const force = (250 - dist) / 250
          p.vx += (dx / dist) * force * 0.03
          p.vy += (dy / dist) * force * 0.03
        }

        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.985
        p.vy *= 0.985

        if (p.x < -50) p.x = w + 50
        if (p.x > w + 50) p.x = -50
        if (p.y < -50) p.y = h + 50
        if (p.y > h + 50) p.y = -50

        const pulseFactor = 0.5 + Math.sin(p.pulse) * 0.5
        const proximity = dist < 250 ? (250 - dist) / 250 : 0
        const alpha = p.baseOpacity + proximity * 0.6 + pulseFactor * 0.1
        const size = p.size + proximity * 2

        ctx.beginPath()
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 70%, 65%, ${alpha})`
        ctx.fill()

        if (proximity > 0) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, size + 4, 0, Math.PI * 2)
          ctx.fillStyle = `hsla(${p.hue}, 80%, 60%, ${proximity * 0.15})`
          ctx.fill()
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const cdx = p.x - q.x
          const cdy = p.y - q.y
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy)
          const maxDist = 120 + proximity * 60

          if (cdist < maxDist) {
            const lineAlpha = (1 - cdist / maxDist) * (0.08 + proximity * 0.15)
            const gradient = ctx.createLinearGradient(p.x, p.y, q.x, q.y)
            gradient.addColorStop(0, `hsla(${p.hue}, 70%, 60%, ${lineAlpha})`)
            gradient.addColorStop(1, `hsla(${q.hue}, 70%, 60%, ${lineAlpha})`)
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = gradient
            ctx.lineWidth = 0.5 + proximity * 0.5
            ctx.stroke()
          }
        }
      }

      animRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
      cancelAnimationFrame(animRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.7 }}
    />
  )
}
