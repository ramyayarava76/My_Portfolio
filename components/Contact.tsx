'use client'

import { motion, useInView, useSpring } from 'framer-motion'
import { useRef } from 'react'

function MagneticLink({ children, href, className, target }: { children: React.ReactNode; href: string; className: string; target?: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useSpring(0, { stiffness: 300, damping: 20 })
  const y = useSpring(0, { stiffness: 300, damping: 20 })

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.25)
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      style={{ x, y }}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      data-cursor-hover
      className={className}
    >
      {children}
    </motion.a>
  )
}

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[180px] aurora-1" />
        <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-pink-600/5 rounded-full blur-[150px] aurora-2" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block text-cyan-400 text-xs font-mono tracking-[0.4em] uppercase mb-4"
          >
            &lt;contact /&gt;
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-display text-5xl md:text-8xl lg:text-[9rem] font-bold mb-6 leading-[0.9]"
          >
            <span className="text-white">Let&apos;s </span>
            <span className="gradient-text">talk</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-32 h-[1px] mx-auto mb-8 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-lg mb-16 max-w-lg mx-auto font-light"
          >
            Open to network engineering roles, consulting, and infrastructure projects.
          </motion.p>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto mb-12"
        >
          <MagneticLink
            href="mailto:ramyay0499@gmail.com"
            className="group card-shine glass-strong rounded-3xl p-10 gradient-border text-center transition-all duration-500 block"
          >
            <motion.div
              whileHover={{ scale: 1.15, rotate: 5 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5 transition-all duration-300"
              style={{ background: 'rgba(139,92,246,0.1)' }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="1.5" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </motion.div>
            <h3 className="font-display font-bold text-white text-xl mb-2">Email</h3>
            <p className="text-gray-500 text-sm group-hover:text-gray-300 transition-colors">ramyay0499@gmail.com</p>
          </MagneticLink>

          <MagneticLink
            href="https://linkedin.com/in/ramyasree-yarava"
            target="_blank"
            className="group card-shine glass-strong rounded-3xl p-10 gradient-border text-center transition-all duration-500 block"
          >
            <motion.div
              whileHover={{ scale: 1.15, rotate: -5 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5 transition-all duration-300"
              style={{ background: 'rgba(236,72,153,0.1)' }}
            >
              <svg viewBox="0 0 24 24" fill="#ec4899" className="w-7 h-7">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </motion.div>
            <h3 className="font-display font-bold text-white text-xl mb-2">LinkedIn</h3>
            <p className="text-gray-500 text-sm group-hover:text-gray-300 transition-colors">ramyasree-yarava</p>
          </MagneticLink>
        </motion.div>

        {/* Extra info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="flex justify-center items-center gap-6 flex-wrap"
        >
          <a href="tel:+12039932626" data-cursor-hover className="text-gray-500 hover:text-white text-sm transition-all duration-300 hover:tracking-wider font-mono">
            +1 203-993-2626
          </a>
          <div className="w-1 h-1 rounded-full bg-gray-700" />
          <span className="text-gray-600 text-sm font-mono">Open to relocate</span>
        </motion.div>
      </div>
    </section>
  )
}
