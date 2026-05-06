'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

interface Node {
  id: string
  label: string
  type: 'cloud' | 'firewall' | 'router' | 'user' | 'core'
  x: number
  y: number
  color: string
}

interface Link {
  from: string
  to: string
}

const NODES: Node[] = [
  { id: 'aws',    label: 'AWS',         type: 'cloud',    x: 100, y: 80,  color: '#8b5cf6' },
  { id: 'azure',  label: 'Azure',       type: 'cloud',    x: 100, y: 220, color: '#06b6d4' },
  { id: 'fw1',    label: 'Palo Alto',   type: 'firewall', x: 280, y: 80,  color: '#ec4899' },
  { id: 'fw2',    label: 'Cisco ASA',   type: 'firewall', x: 280, y: 220, color: '#ec4899' },
  { id: 'core',   label: 'CORE',        type: 'core',     x: 460, y: 150, color: '#a78bfa' },
  { id: 'rtr1',   label: 'Router-01',   type: 'router',   x: 640, y: 80,  color: '#f97316' },
  { id: 'rtr2',   label: 'Router-02',   type: 'router',   x: 640, y: 220, color: '#f97316' },
  { id: 'users1', label: '1000+ Users', type: 'user',     x: 820, y: 80,  color: '#22d3ee' },
  { id: 'users2', label: 'Branches',    type: 'user',     x: 820, y: 220, color: '#22d3ee' },
]

const LINKS: Link[] = [
  { from: 'aws', to: 'fw1' },
  { from: 'azure', to: 'fw2' },
  { from: 'fw1', to: 'core' },
  { from: 'fw2', to: 'core' },
  { from: 'core', to: 'rtr1' },
  { from: 'core', to: 'rtr2' },
  { from: 'rtr1', to: 'users1' },
  { from: 'rtr2', to: 'users2' },
]

function NodeIcon({ type }: { type: Node['type'] }) {
  const props = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, className: 'w-5 h-5' }
  switch (type) {
    case 'cloud':
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.848 5.25 5.25 0 0 0-10.233 2.33A4.502 4.502 0 0 0 2.25 15Z" />
        </svg>
      )
    case 'firewall':
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
        </svg>
      )
    case 'router':
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m-12 3h.008v.008H6v-.008Zm3 0h.008v.008H9v-.008Z" />
        </svg>
      )
    case 'user':
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
        </svg>
      )
    case 'core':
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
      )
  }
}

function getNode(id: string) {
  return NODES.find(n => n.id === id)!
}

function PacketAnimation({ link, delay, color }: { link: Link; delay: number; color: string }) {
  const a = getNode(link.from)
  const b = getNode(link.to)

  return (
    <motion.circle
      r="3"
      fill={color}
      initial={{ cx: a.x, cy: a.y, opacity: 0 }}
      animate={{
        cx: [a.x, b.x],
        cy: [a.y, b.y],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        repeatDelay: 0.5,
        times: [0, 0.1, 0.9, 1],
        ease: 'linear',
      }}
      style={{ filter: `drop-shadow(0 0 6px ${color})` }}
    />
  )
}

export default function NetworkTopology() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="topology" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-[20%] left-[20%] w-[600px] h-[600px] bg-cyan-600/4 rounded-full blur-[180px] aurora-1" />
        <div className="absolute bottom-[10%] right-[10%] w-[500px] h-[500px] bg-purple-600/4 rounded-full blur-[150px] aurora-2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block text-cyan-400 text-xs font-mono tracking-[0.4em] uppercase mb-4"
          >
            &lt;topology /&gt;
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display text-4xl md:text-6xl font-bold text-white mb-3"
          >
            What I <span className="gradient-text">orchestrate</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-gray-500 text-sm font-mono"
          >
            Live packets traversing the stack →
          </motion.p>
        </motion.div>

        {/* Topology + Live Monitor */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Topology SVG */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="lg:col-span-2 card-shine glass-strong rounded-3xl p-6 md:p-8 gradient-border relative overflow-hidden"
          >
            <div className="flex items-center gap-2 mb-4 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-gray-500">PRODUCTION NETWORK · LIVE</span>
            </div>

            <svg viewBox="0 0 920 320" className="w-full h-auto">
              {/* Grid */}
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(139,92,246,0.05)" strokeWidth="0.5" />
                </pattern>
                <radialGradient id="coreGlow">
                  <stop offset="0%" stopColor="rgba(167,139,250,0.4)" />
                  <stop offset="100%" stopColor="rgba(167,139,250,0)" />
                </radialGradient>
              </defs>
              <rect width="920" height="320" fill="url(#grid)" />

              {/* Core glow */}
              <circle cx="460" cy="150" r="60" fill="url(#coreGlow)" />

              {/* Links */}
              {LINKS.map((link, i) => {
                const a = getNode(link.from)
                const b = getNode(link.to)
                return (
                  <g key={`link-${i}`}>
                    <line
                      x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                      stroke="rgba(139,92,246,0.15)"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <motion.line
                      x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                      stroke={a.color}
                      strokeWidth="1"
                      strokeDasharray="6 6"
                      opacity="0.4"
                      animate={{ strokeDashoffset: [0, -24] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    />
                  </g>
                )
              })}

              {/* Flowing packets */}
              {LINKS.map((link, i) => (
                <PacketAnimation
                  key={`packet-${i}`}
                  link={link}
                  delay={i * 0.3}
                  color={getNode(link.from).color}
                />
              ))}

              {/* Nodes */}
              {NODES.map((node) => {
                const isCore = node.type === 'core'
                const size = isCore ? 36 : 28
                return (
                  <motion.g
                    key={node.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + Math.random() * 0.4, type: 'spring' }}
                    style={{ cursor: 'none' }}
                  >
                    {/* Pulse ring */}
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={size}
                      fill="none"
                      stroke={node.color}
                      strokeWidth="1"
                      animate={{ r: [size, size + 12], opacity: [0.4, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: Math.random() }}
                    />
                    {/* Outer */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={size}
                      fill={`${node.color}10`}
                      stroke={node.color}
                      strokeWidth="1"
                      style={{ filter: `drop-shadow(0 0 8px ${node.color}40)` }}
                    />
                    {/* Inner glow */}
                    <circle cx={node.x} cy={node.y} r={size - 8} fill={`${node.color}15`} />
                  </motion.g>
                )
              })}

              {/* Node labels (HTML overlay would be better but inline for portability) */}
              {NODES.map((node) => (
                <g key={`label-${node.id}`}>
                  <foreignObject x={node.x - 30} y={node.y - 8} width="60" height="16">
                    <div style={{
                      color: node.color,
                      fontSize: '8px',
                      fontWeight: 700,
                      textAlign: 'center',
                      fontFamily: 'monospace',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                    }}>
                      {node.label}
                    </div>
                  </foreignObject>
                </g>
              ))}
            </svg>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mt-4 text-[10px] font-mono">
              {[
                { label: 'CLOUD', color: '#8b5cf6' },
                { label: 'FIREWALL', color: '#ec4899' },
                { label: 'CORE', color: '#a78bfa' },
                { label: 'ROUTER', color: '#f97316' },
                { label: 'EDGE', color: '#22d3ee' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 text-gray-500">
                  <span className="w-2 h-2 rounded-full" style={{ background: item.color, boxShadow: `0 0 6px ${item.color}` }} />
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Live Monitor */}
          <LiveMonitor isInView={isInView} />
        </div>
      </div>
    </section>
  )
}

function LiveMonitor({ isInView }: { isInView: boolean }) {
  const [latency, setLatency] = useState(12)
  const [bandwidth, setBandwidth] = useState<number[]>(Array(20).fill(50))
  const [uptime, setUptime] = useState(99.97)
  const [packets, setPackets] = useState(0)

  useEffect(() => {
    const i1 = setInterval(() => {
      setLatency(8 + Math.random() * 8)
      setBandwidth(prev => [...prev.slice(1), 30 + Math.random() * 60])
      setPackets(p => p + Math.floor(Math.random() * 47) + 12)
    }, 800)
    return () => clearInterval(i1)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.6, duration: 0.8 }}
      className="card-shine glass-strong rounded-3xl p-6 gradient-border relative overflow-hidden"
    >
      <div className="flex items-center gap-2 mb-5 text-xs font-mono">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <span className="text-gray-500">MONITOR</span>
      </div>

      {/* Bandwidth chart */}
      <div className="mb-5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[10px] font-mono text-gray-500 tracking-wider">BANDWIDTH</span>
          <span className="text-xs font-mono text-cyan-400">{Math.round(bandwidth[bandwidth.length - 1])} Mbps</span>
        </div>
        <svg viewBox="0 0 200 60" className="w-full h-16">
          <defs>
            <linearGradient id="bwgrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d={`M 0 60 ${bandwidth.map((v, i) => `L ${i * 10.5} ${60 - v * 0.7}`).join(' ')} L 200 60 Z`}
            fill="url(#bwgrad)"
          />
          <motion.path
            d={`M 0 ${60 - bandwidth[0] * 0.7} ${bandwidth.map((v, i) => `L ${i * 10.5} ${60 - v * 0.7}`).join(' ')}`}
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1.5"
            style={{ filter: 'drop-shadow(0 0 4px #22d3ee)' }}
          />
        </svg>
      </div>

      {/* Latency ring */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
          <div className="text-[10px] font-mono text-gray-500 tracking-wider mb-1">LATENCY</div>
          <div className="text-2xl font-display font-bold text-emerald-400 font-mono">{latency.toFixed(1)}<span className="text-xs text-gray-500 ml-1">ms</span></div>
        </div>
        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
          <div className="text-[10px] font-mono text-gray-500 tracking-wider mb-1">UPTIME</div>
          <div className="text-2xl font-display font-bold text-purple-400 font-mono">{uptime}<span className="text-xs text-gray-500">%</span></div>
        </div>
      </div>

      {/* Packets counter */}
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] mb-5">
        <div className="text-[10px] font-mono text-gray-500 tracking-wider mb-1">PACKETS PROCESSED</div>
        <motion.div
          key={packets}
          initial={{ scale: 1.05, color: '#a78bfa' }}
          animate={{ scale: 1, color: '#fff' }}
          transition={{ duration: 0.3 }}
          className="text-xl font-display font-bold font-mono"
        >
          {packets.toLocaleString()}
        </motion.div>
      </div>

      {/* Status */}
      <div className="flex items-center justify-between text-[10px] font-mono">
        <span className="text-gray-500 tracking-wider">STATUS</span>
        <span className="flex items-center gap-2 text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          ALL SYSTEMS NOMINAL
        </span>
      </div>
    </motion.div>
  )
}
