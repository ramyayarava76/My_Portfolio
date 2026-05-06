'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function CountUp({ target, suffix = '', isInView }: { target: number; suffix?: string; isInView: boolean }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!isInView) return
    const start = Date.now()
    const dur = 1800
    const t = setInterval(() => {
      const p = Math.min((Date.now() - start) / dur, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setV(Math.floor(e * target))
      if (p >= 1) clearInterval(t)
    }, 16)
    return () => clearInterval(t)
  }, [isInView, target])
  return <span>{v}{suffix}</span>
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-pink-600/4 rounded-full blur-[150px] aurora-1" />
        <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] bg-purple-600/3 rounded-full blur-[120px] aurora-3" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block text-pink-400 text-xs font-mono tracking-[0.4em] uppercase mb-4"
          >
            &lt;skills /&gt;
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display text-4xl md:text-6xl font-bold text-white"
          >
            Tech <span className="gradient-text">Arsenal</span>
          </motion.h2>
        </motion.div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 md:auto-rows-[180px]">
          {/* Big Cloud card */}
          <BentoCard delay={0.1} isInView={isInView} className="md:col-span-2 md:row-span-2">
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-2 mb-3 text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span className="text-purple-400 tracking-wider">CLOUD</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">AWS · Azure</h3>

              {/* Cloud skill orbs */}
              <div className="grid grid-cols-2 gap-2 mb-auto">
                {[
                  { n: 'VPC', l: 92 },
                  { n: 'VNets', l: 85 },
                  { n: 'Transit GW', l: 88 },
                  { n: 'NAT GW', l: 90 },
                  { n: 'Sec Groups', l: 95 },
                  { n: 'Hybrid', l: 82 },
                ].map((s, i) => (
                  <motion.div
                    key={s.n}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    data-cursor-hover
                    className="relative px-3 py-2 rounded-lg bg-purple-500/[0.06] border border-purple-500/15 group overflow-hidden"
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${s.l}%` } : {}}
                      transition={{ delay: 0.6 + i * 0.05, duration: 1 }}
                      className="absolute inset-y-0 left-0 bg-purple-500/[0.08]"
                    />
                    <div className="relative flex justify-between items-center text-xs">
                      <span className="text-white font-medium">{s.n}</span>
                      <span className="text-purple-300 font-mono text-[10px]">{s.l}%</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Years counter */}
          <BentoCard delay={0.2} isInView={isInView} className="md:col-span-1">
            <div className="flex flex-col h-full justify-center text-center">
              <div className="text-5xl md:text-6xl font-display font-bold gradient-text mb-1">
                <CountUp target={5} suffix="+" isInView={isInView} />
              </div>
              <div className="text-[10px] font-mono text-gray-500 tracking-widest uppercase">Years</div>
            </div>
          </BentoCard>

          {/* Users counter */}
          <BentoCard delay={0.25} isInView={isInView} className="md:col-span-1">
            <div className="flex flex-col h-full justify-center text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-cyan-400 mb-1 font-mono">
                <CountUp target={1000} suffix="+" isInView={isInView} />
              </div>
              <div className="text-[10px] font-mono text-gray-500 tracking-widest uppercase">Users</div>
            </div>
          </BentoCard>

          {/* Firewalls */}
          <BentoCard delay={0.3} isInView={isInView} className="md:col-span-1">
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-2 mb-2 text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                <span className="text-pink-400 tracking-wider">FIREWALL</span>
              </div>
              <div className="space-y-1.5 mt-1">
                {['Palo Alto', 'Cisco ASA', 'Fortinet'].map((s, i) => (
                  <motion.div
                    key={s}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="text-xs text-gray-300 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-pink-400" />
                    {s}
                  </motion.div>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* VPN */}
          <BentoCard delay={0.35} isInView={isInView} className="md:col-span-1">
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-2 mb-2 text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                <span className="text-orange-400 tracking-wider">VPN</span>
              </div>
              <div className="text-2xl font-display font-bold text-white mt-1">
                IPsec · SSL
              </div>
              <div className="text-[10px] text-gray-500 mt-auto font-mono">100+ tunnels</div>
            </div>
          </BentoCard>

          {/* Networking row */}
          <BentoCard delay={0.4} isInView={isInView} className="md:col-span-2">
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-2 mb-3 text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                <span className="text-orange-400 tracking-wider">NETWORKING</span>
              </div>
              <div className="flex flex-wrap gap-2 content-start flex-1">
                {['TCP/IP', 'OSPF', 'BGP', 'VLANs', 'STP', 'DNS', 'DHCP', 'QoS', 'Subnetting'].map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.04 }}
                    whileHover={{ scale: 1.1, color: '#f97316' }}
                    data-cursor-hover
                    className="px-2.5 py-1 text-xs rounded-md bg-orange-500/[0.05] border border-orange-500/15 text-gray-300 hover:text-orange-400 transition-colors"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Tools row */}
          <BentoCard delay={0.45} isInView={isInView} className="md:col-span-2">
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-2 mb-3 text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span className="text-cyan-400 tracking-wider">MONITORING / TOOLS</span>
              </div>
              <div className="flex flex-wrap gap-2 content-start flex-1">
                {['Wireshark', 'Splunk', 'IBM QRadar', 'tcpdump', 'SNMP', 'NetFlow', 'Python'].map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + i * 0.04 }}
                    whileHover={{ scale: 1.1 }}
                    data-cursor-hover
                    className="px-2.5 py-1 text-xs rounded-md bg-cyan-500/[0.05] border border-cyan-500/15 text-gray-300 hover:text-cyan-400 transition-colors"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}

function BentoCard({
  children,
  className = '',
  delay = 0,
  isInView,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  isInView: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, scale: 1.01 }}
      data-cursor-hover
      className={`card-shine glass-strong rounded-2xl p-5 gradient-border transition-all duration-500 relative overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  )
}
