'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

// Approximate USA dot positions (svg coords for visual map)
const cities = [
  { name: 'Boston', role: 'State Street Bank', period: '2024 — Present', x: 815, y: 145, color: '#8b5cf6' },
  { name: 'Chicago', role: 'Spirit Airlines', period: '2019 — 2021', x: 620, y: 175, color: '#f97316' },
  { name: 'Long Beach', role: 'Apollo Healthcare', period: '2021 — 2022', x: 180, y: 240, color: '#ec4899' },
]

// Stylized US-shaped dot pattern (approximate landmass via dot grid)
const dotPattern: { x: number; y: number }[] = []
for (let y = 100; y <= 290; y += 12) {
  for (let x = 100; x <= 870; x += 14) {
    // Approximate US shape — central blob with tapering
    const cx = 480
    const cy = 200
    const dx = x - cx
    const dy = (y - cy) * 1.6
    const dist = Math.sqrt(dx * dx + dy * dy)
    if (dist < 380 && Math.abs(dy) < 110) {
      // Carve out roughly continent-like shape
      if (x < 180 && y > 250) continue
      if (x > 850 && y < 130) continue
      if (x < 130 && y < 150) continue
      dotPattern.push({ x, y })
    }
  }
}

export default function WorldMap() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center mb-12"
        >
          <span className="inline-block text-purple-400 text-xs font-mono tracking-[0.4em] uppercase mb-4">
            &lt;coverage /&gt;
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
            Coast to <span className="gradient-text">coast</span>
          </h2>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="card-shine glass-strong rounded-3xl p-6 md:p-10 gradient-border relative overflow-hidden"
        >
          <svg viewBox="0 0 970 380" className="w-full h-auto">
            {/* Map dots */}
            {dotPattern.map((d, i) => (
              <motion.circle
                key={i}
                cx={d.x}
                cy={d.y}
                r="1.2"
                fill="rgba(139,92,246,0.25)"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.3 + (i * 0.002), duration: 0.3 }}
              />
            ))}

            {/* Connection arcs between cities */}
            {cities.map((city, i) => {
              const next = cities[(i + 1) % cities.length]
              const midX = (city.x + next.x) / 2
              const midY = Math.min(city.y, next.y) - 60
              const path = `M ${city.x} ${city.y} Q ${midX} ${midY} ${next.x} ${next.y}`
              return (
                <g key={`arc-${i}`}>
                  <motion.path
                    d={path}
                    fill="none"
                    stroke={`${city.color}40`}
                    strokeWidth="1"
                    strokeDasharray="5 5"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ delay: 1 + i * 0.3, duration: 1.5 }}
                  />
                  {/* Traveling dot */}
                  <motion.circle
                    r="3"
                    fill={city.color}
                    style={{ filter: `drop-shadow(0 0 6px ${city.color})`, offsetPath: `path('${path}')` }}
                    animate={{ offsetDistance: ['0%', '100%'] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 2 + i * 0.5, ease: 'easeInOut' }}
                  />
                </g>
              )
            })}

            {/* City pins */}
            {cities.map((city, i) => (
              <motion.g
                key={city.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1 + i * 0.2, type: 'spring', stiffness: 200 }}
                style={{ cursor: 'none' }}
              >
                {/* Pulse rings */}
                <motion.circle
                  cx={city.x} cy={city.y} r="8"
                  fill="none" stroke={city.color}
                  animate={{ r: [8, 28], opacity: [0.7, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.circle
                  cx={city.x} cy={city.y} r="8"
                  fill="none" stroke={city.color}
                  animate={{ r: [8, 28], opacity: [0.7, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                />
                {/* Center dot */}
                <circle cx={city.x} cy={city.y} r="6" fill={city.color}
                  style={{ filter: `drop-shadow(0 0 10px ${city.color})` }} />
                <circle cx={city.x} cy={city.y} r="2.5" fill="#fff" />
              </motion.g>
            ))}
          </svg>

          {/* City legend cards */}
          <div className="grid md:grid-cols-3 gap-3 mt-6">
            {cities.map((city, i) => (
              <motion.div
                key={city.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.5 + i * 0.1 }}
                whileHover={{ y: -3 }}
                data-cursor-hover
                className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.1] transition-all"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full" style={{ background: city.color, boxShadow: `0 0 8px ${city.color}` }} />
                  <span className="text-white text-sm font-bold">{city.name}</span>
                </div>
                <div className="text-xs text-gray-500">{city.role}</div>
                <div className="text-[10px] text-gray-600 font-mono mt-1">{city.period}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
