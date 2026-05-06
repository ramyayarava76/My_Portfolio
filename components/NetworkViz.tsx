'use client'

import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function OrbitRing({ radius, duration, items, color, reverse = false }: {
  radius: number; duration: number; items: string[]; color: string; reverse?: boolean
}) {
  return (
    <motion.div
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
      className="absolute"
      style={{
        width: radius * 2,
        height: radius * 2,
        left: `calc(50% - ${radius}px)`,
        top: `calc(50% - ${radius}px)`,
      }}
    >
      {/* Orbit path */}
      <div
        className="absolute inset-0 rounded-full"
        style={{ border: `1px solid ${color}15` }}
      />
      {items.map((item, i) => {
        const angle = (i / items.length) * 360
        const rad = (angle * Math.PI) / 180
        const x = radius + Math.cos(rad) * radius - 28
        const y = radius + Math.sin(rad) * radius - 16
        return (
          <motion.div
            key={item}
            animate={{ rotate: reverse ? 360 : -360 }}
            transition={{ duration, repeat: Infinity, ease: 'linear' }}
            className="absolute"
            style={{ left: x, top: y }}
          >
            <div
              className="px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider whitespace-nowrap glass-strong"
              style={{ color, border: `1px solid ${color}30`, boxShadow: `0 0 15px ${color}10` }}
              data-cursor-hover
            >
              {item}
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const startTime = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function NetworkViz() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 30])

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-[20%] left-[30%] w-[600px] h-[600px] bg-purple-600/4 rounded-full blur-[180px] aurora-1" />
        <div className="absolute bottom-[20%] right-[20%] w-[500px] h-[500px] bg-cyan-600/3 rounded-full blur-[150px] aurora-3" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block text-violet-400 text-xs font-mono tracking-[0.4em] uppercase mb-4"
          >
            &lt;network /&gt;
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display text-4xl md:text-6xl font-bold text-white"
          >
            Infrastructure <span className="gradient-text">Universe</span>
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Orbit visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 1 }}
            className="relative aspect-square max-w-[500px] mx-auto w-full"
          >
            {/* Center core */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="relative"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center glass-strong"
                  style={{ boxShadow: '0 0 40px rgba(139,92,246,0.2), 0 0 80px rgba(139,92,246,0.05)' }}
                >
                  <span className="font-display font-bold text-white text-lg">NET</span>
                </div>
                <div className="absolute inset-0 rounded-full pulse-ring text-purple-500/30" />
              </motion.div>
            </div>

            {/* Orbit rings */}
            <OrbitRing
              radius={100}
              duration={20}
              items={['AWS', 'Azure', 'VPC']}
              color="#8b5cf6"
            />
            <OrbitRing
              radius={160}
              duration={30}
              items={['Palo Alto', 'Cisco ASA', 'Fortinet', 'ACLs']}
              color="#ec4899"
              reverse
            />
            <OrbitRing
              radius={220}
              duration={40}
              items={['Splunk', 'Wireshark', 'QRadar', 'SNMP', 'IPsec']}
              color="#f97316"
            />
          </motion.div>

          {/* Stats + visual cards */}
          <div className="space-y-6">
            {/* Big stat cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: 1000, suffix: '+', label: 'Users Managed', color: '#8b5cf6' },
                { value: 100, suffix: '+', label: 'VPN Tunnels', color: '#ec4899' },
                { value: 10, suffix: '+', label: 'Locations', color: '#f97316' },
                { value: 5, suffix: '+', label: 'Years', color: '#06b6d4' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                  whileHover={{ y: -5, scale: 1.03 }}
                  data-cursor-hover
                  className="card-shine glass-strong rounded-2xl p-6 gradient-border text-center"
                >
                  <div className="text-3xl md:text-4xl font-display font-bold mb-1" style={{ color: stat.color }}>
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Compliance visual */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="card-shine glass-strong rounded-2xl p-6 gradient-border"
            >
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-4">Compliance Standards</div>
              <div className="flex gap-3 flex-wrap">
                {['PCI-DSS', 'HIPAA', 'NIST', 'SOX'].map((cert, i) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 1 + i * 0.1, type: 'spring' }}
                    whileHover={{ scale: 1.1 }}
                    data-cursor-hover
                    className="relative w-16 h-16 rounded-xl glass-strong flex items-center justify-center group"
                    style={{ border: `1px solid rgba(139,92,246,0.15)` }}
                  >
                    <span className="text-[10px] font-bold text-gray-400 group-hover:text-white transition-colors tracking-wider">{cert}</span>
                    <div className="absolute inset-0 rounded-xl bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
