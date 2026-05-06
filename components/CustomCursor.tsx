'use client'

import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

const SECTION_COLORS: Record<string, { primary: string; rgb: string }> = {
  hero:       { primary: '#a78bfa', rgb: '167, 139, 250' },
  about:      { primary: '#8b5cf6', rgb: '139, 92, 246' },
  topology:   { primary: '#06b6d4', rgb: '6, 182, 212' },
  skills:     { primary: '#ec4899', rgb: '236, 72, 153' },
  experience: { primary: '#f97316', rgb: '249, 115, 22' },
  contact:    { primary: '#22d3ee', rgb: '34, 211, 238' },
}

export default function CustomCursor() {
  const [hovering, setHovering] = useState(false)
  const [hidden, setHidden] = useState(true)
  const [clicking, setClicking] = useState(false)
  const [section, setSection] = useState('hero')

  const x = useSpring(0, { stiffness: 800, damping: 35 })
  const y = useSpring(0, { stiffness: 800, damping: 35 })
  const trailX = useSpring(0, { stiffness: 120, damping: 20 })
  const trailY = useSpring(0, { stiffness: 120, damping: 20 })
  const glowX = useSpring(0, { stiffness: 60, damping: 20 })
  const glowY = useSpring(0, { stiffness: 60, damping: 20 })

  useEffect(() => {
    if (typeof window !== 'undefined' && 'ontouchstart' in window) return

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      trailX.set(e.clientX)
      trailY.set(e.clientY)
      glowX.set(e.clientX)
      glowY.set(e.clientY)
      setHidden(false)

      // Section detection
      const sections = ['hero', 'about', 'topology', 'skills', 'experience', 'contact']
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= e.clientY && rect.bottom >= e.clientY) {
            setSection(id)
            break
          }
        }
      }

      // Card shine
      document.querySelectorAll('.card-shine').forEach(card => {
        const rect = (card as HTMLElement).getBoundingClientRect()
        ;(card as HTMLElement).style.setProperty('--mouse-x', (e.clientX - rect.left) + 'px')
        ;(card as HTMLElement).style.setProperty('--mouse-y', (e.clientY - rect.top) + 'px')
      })
    }

    const enter = () => setHovering(true)
    const leave = () => setHovering(false)
    const down = () => setClicking(true)
    const up = () => setClicking(false)
    const out = () => setHidden(true)

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    window.addEventListener('mouseleave', out)

    const observe = () => {
      document.querySelectorAll('a, button, [data-cursor-hover]').forEach(el => {
        el.addEventListener('mouseenter', enter)
        el.addEventListener('mouseleave', leave)
      })
    }
    observe()
    const observer = new MutationObserver(observe)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('mouseleave', out)
      observer.disconnect()
    }
  }, [x, y, trailX, trailY, glowX, glowY])

  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null

  const color = SECTION_COLORS[section] || SECTION_COLORS.hero

  return (
    <>
      {/* Center dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10001] mix-blend-difference"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{
            scale: clicking ? 0.4 : hovering ? 2.8 : 1,
            opacity: hidden ? 0 : 1,
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="w-3 h-3 rounded-full bg-white"
        />
      </motion.div>

      {/* Section-colored ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000]"
        style={{ x: trailX, y: trailY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{
            width: hovering ? 60 : 36,
            height: hovering ? 60 : 36,
            opacity: hidden ? 0 : hovering ? 0.8 : 0.35,
            borderColor: color.primary,
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="rounded-full border"
          style={{
            boxShadow: hovering
              ? `0 0 30px rgba(${color.rgb}, 0.5), inset 0 0 20px rgba(${color.rgb}, 0.15)`
              : `0 0 15px rgba(${color.rgb}, 0.2)`,
          }}
        />
      </motion.div>

      {/* Section-colored glow halo */}
      <motion.div
        className="fixed pointer-events-none z-[9996]"
        style={{ x: glowX, y: glowY, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          animate={{
            opacity: hidden ? 0 : 0.18,
            scale: hovering ? 1.4 : 1,
          }}
          transition={{ duration: 0.6 }}
          className="w-[400px] h-[400px] rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(${color.rgb}, 0.5) 0%, rgba(${color.rgb}, 0.1) 35%, transparent 65%)`,
            filter: 'blur(20px)',
            transition: 'background 0.6s ease',
          }}
        />
      </motion.div>
    </>
  )
}
