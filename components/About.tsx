'use client'

import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const parallaxY = useTransform(scrollYProgress, [0, 1], [80, -80])

  const cards = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.848 5.25 5.25 0 0 0-10.233 2.33A4.502 4.502 0 0 0 2.25 15Z" />
        </svg>
      ),
      title: 'Cloud',
      desc: 'AWS & Azure',
      color: '#8b5cf6',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
        </svg>
      ),
      title: 'Security',
      desc: 'PCI-DSS / HIPAA',
      color: '#ec4899',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z" />
        </svg>
      ),
      title: 'Infra',
      desc: 'Enterprise-scale',
      color: '#f97316',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
        </svg>
      ),
      title: 'MS Degree',
      desc: "KSU '24",
      color: '#06b6d4',
    },
  ]

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background aurora */}
      <div className="absolute inset-0">
        <motion.div style={{ y: parallaxY }} className="absolute top-[10%] left-[-5%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] aurora-2" />
        <motion.div style={{ y: parallaxY }} className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-pink-600/5 rounded-full blur-[130px] aurora-1" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-purple-400 text-xs font-mono tracking-[0.4em] uppercase mb-4"
          >
            &lt;about /&gt;
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display text-4xl md:text-6xl font-bold text-white"
          >
            Building secure, scalable{' '}
            <span className="gradient-text">networks</span>
          </motion.h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 mb-12">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              data-cursor-hover
              className="card-shine glass-strong rounded-2xl p-6 md:p-8 text-center gradient-border transition-all duration-500 group"
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 transition-all duration-300"
                style={{ background: `${card.color}12`, color: card.color }}
              >
                {card.icon}
              </motion.div>
              <h3 className="font-display font-bold text-white text-lg mb-1">{card.title}</h3>
              <p className="text-xs text-gray-500">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Domains banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          whileHover={{ scale: 1.01 }}
          className="card-shine glass-strong rounded-3xl p-10 md:p-14 gradient-border overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-purple-600/5 rounded-full blur-[100px]" />
          <div className="relative grid md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-3">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                Experienced across{' '}
                <span className="text-white font-semibold">banking, healthcare, and aviation</span>
                {' '}— architecting networks that thousands depend on every day.
              </p>
            </div>
            <div className="md:col-span-2 flex flex-col gap-4">
              {[
                { domain: 'Banking', company: 'State Street Bank', color: '#8b5cf6' },
                { domain: 'Healthcare', company: 'Apollo Healthcare', color: '#ec4899' },
                { domain: 'Aviation', company: 'Spirit Airlines', color: '#f97316' },
              ].map((item, i) => (
                <motion.div
                  key={item.domain}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 group"
                  data-cursor-hover
                >
                  <div
                    className="w-8 h-[2px] rounded-full transition-all duration-300 group-hover:w-12"
                    style={{ background: item.color }}
                  />
                  <div>
                    <span className="text-white text-sm font-medium">{item.domain}</span>
                    <span className="text-gray-600 text-xs ml-2">{item.company}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
