'use client'

import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'

const experiences = [
  {
    company: 'State Street Bank',
    role: 'Senior Network Engineer',
    period: '2024 — Present',
    location: 'Boston, MA',
    domain: 'Banking',
    color: '#8b5cf6',
    bg: 'from-purple-600/5 to-transparent',
    tech: ['AWS', 'Palo Alto', 'Splunk', 'Wireshark', 'Cisco AnyConnect'],
    highlights: [
      'AWS production infrastructure for 1000+ users',
      'VPC routing, NAT gateways & security groups',
      'Palo Alto firewall policy optimization',
      'VPN access for 1000+ concurrent sessions',
    ],
  },
  {
    company: 'Apollo Healthcare',
    role: 'Network Engineer',
    period: '2021 — 2022',
    location: 'Long Beach, CA',
    domain: 'Healthcare',
    color: '#ec4899',
    bg: 'from-pink-600/5 to-transparent',
    tech: ['Azure', 'Cisco ASA', 'Fortinet', 'IBM QRadar'],
    highlights: [
      'Network across 10+ hospital locations',
      'Azure VNet peering & hybrid routing',
      'Network segmentation for EMR systems',
      'HIPAA-compliant security monitoring',
    ],
  },
  {
    company: 'Spirit Airlines',
    role: 'Jr. Network Security Engineer',
    period: '2019 — 2021',
    location: 'Chicago, IL',
    domain: 'Aviation',
    color: '#f97316',
    bg: 'from-orange-600/5 to-transparent',
    tech: ['Cisco ASA', 'IPsec VPN', 'WAN/LAN', 'SNMP'],
    highlights: [
      'WAN/LAN across distributed airports',
      '100+ site-to-site VPN connections',
      'Layer 2/3 troubleshooting at scale',
      'Real-time check-in system uptime',
    ],
  },
]

function ExperienceCard({ exp, index, isInView }: { exp: typeof experiences[0]; index: number; isInView: boolean }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor-hover
      className="relative"
    >
      {/* Timeline connector */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/5 to-transparent hidden md:block" />
      <motion.div
        animate={{ scale: hovered ? 1.8 : 1, background: hovered ? exp.color : 'rgba(255,255,255,0.1)' }}
        className="absolute left-[26px] top-10 w-3 h-3 rounded-full border-2 hidden md:block z-10"
        style={{ borderColor: exp.color }}
      />

      <div className="md:ml-20">
        <motion.div
          whileHover={{ y: -5, scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="card-shine glass-strong rounded-3xl p-8 md:p-10 gradient-border overflow-hidden relative"
        >
          {/* Glow on hover */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(600px circle at 50% 0%, ${exp.color}08, transparent 60%)`,
            }}
          />

          {/* Header */}
          <div className="flex flex-wrap items-center gap-3 mb-6 relative">
            <motion.span
              whileHover={{ scale: 1.1 }}
              className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase"
              style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}25` }}
            >
              {exp.domain}
            </motion.span>
            <span className="text-sm text-gray-500 font-mono">{exp.period}</span>
          </div>

          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-1 relative">{exp.role}</h3>
          <p className="text-gray-400 mb-6 relative">{exp.company} — {exp.location}</p>

          {/* Highlights */}
          <div className="grid md:grid-cols-2 gap-3 mb-6 relative">
            {exp.highlights.map((h, j) => (
              <motion.div
                key={j}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.2 + j * 0.05 }}
                className="flex items-start gap-3 text-sm text-gray-400 group/item"
              >
                <motion.span
                  animate={{ scale: hovered ? 1.5 : 1 }}
                  className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300"
                  style={{ background: exp.color, boxShadow: hovered ? `0 0 8px ${exp.color}50` : 'none' }}
                />
                <span className="group-hover/item:text-gray-300 transition-colors">{h}</span>
              </motion.div>
            ))}
          </div>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 relative">
            {exp.tech.map((t, j) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + index * 0.2 + j * 0.04 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-4 py-1.5 rounded-full text-xs font-medium glass-strong transition-all duration-300"
                style={{
                  color: exp.color,
                  border: `1px solid ${exp.color}20`,
                }}
                data-cursor-hover
              >
                {t}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%'])

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] bg-purple-600/4 rounded-full blur-[150px] aurora-2" />
        <div className="absolute bottom-[20%] right-[-10%] w-[400px] h-[400px] bg-orange-600/3 rounded-full blur-[130px] aurora-3" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block text-orange-400 text-xs font-mono tracking-[0.4em] uppercase mb-4"
          >
            &lt;experience /&gt;
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display text-4xl md:text-6xl font-bold text-white"
          >
            Where I&apos;ve <span className="gradient-text">worked</span>
          </motion.h2>
        </motion.div>

        {/* Animated timeline line */}
        <div className="hidden md:block absolute left-[calc(50%-1.5rem+26px)] top-[240px] w-px bottom-40 overflow-hidden" style={{ maxWidth: '1px' }}>
          <motion.div
            style={{ height: lineHeight }}
            className="w-full bg-gradient-to-b from-purple-500/40 via-pink-500/40 to-orange-500/40"
          />
        </div>

        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}
