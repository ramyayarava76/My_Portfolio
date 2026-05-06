'use client'

import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

function TextScramble({ text, delay = 0 }: { text: string; delay?: number }) {
  const [display, setDisplay] = useState('')
  const chars = '!<>-_\\/[]{}—=+*^?#________'

  useEffect(() => {
    let frame = 0
    const length = text.length
    let running = true

    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (!running) return
        frame++
        const progress = Math.min(frame / (length * 2), 1)
        const revealed = Math.floor(progress * length)

        let output = ''
        for (let i = 0; i < length; i++) {
          if (i < revealed) {
            output += text[i]
          } else if (i === revealed) {
            output += chars[Math.floor(Math.random() * chars.length)]
          } else {
            output += chars[Math.floor(Math.random() * chars.length)]
          }
        }
        setDisplay(output)

        if (progress >= 1) {
          clearInterval(interval)
          setDisplay(text)
        }
      }, 30)

      return () => clearInterval(interval)
    }, delay)

    return () => {
      running = false
      clearTimeout(timeout)
    }
  }, [text, delay, chars])

  return <span>{display}</span>
}

function MagneticButton({ children, href, className }: { children: React.ReactNode; href: string; className: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useSpring(0, { stiffness: 300, damping: 20 })
  const y = useSpring(0, { stiffness: 300, damping: 20 })

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const cx = e.clientX - rect.left - rect.width / 2
    const cy = e.clientY - rect.top - rect.height / 2
    x.set(cx * 0.3)
    y.set(cy * 0.3)
  }

  const reset = () => { x.set(0); y.set(0) }

  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x, y }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      data-cursor-hover
      className={className}
    >
      {children}
    </motion.a>
  )
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-400, 400], [8, -8])
  const rotateY = useTransform(mouseX, [-400, 400], [-8, 8])
  const springRotateX = useSpring(rotateX, { stiffness: 100, damping: 20 })
  const springRotateY = useSpring(rotateY, { stiffness: 100, damping: 20 })

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect()
      if (!rect) return
      mouseX.set(e.clientX - rect.left - rect.width / 2)
      mouseY.set(e.clientY - rect.top - rect.height / 2)
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [mouseX, mouseY])

  const letterVariants = {
    hidden: { y: 100, opacity: 0, rotateX: -80 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        delay: 0.8 + i * 0.04,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    }),
  }

  const name1 = 'Ramya'
  const name2 = 'Yarava'

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[700px] h-[700px] bg-purple-600/8 rounded-full blur-[150px] morph-blob aurora-1" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-pink-600/8 rounded-full blur-[130px] morph-blob aurora-2" />
        <div className="absolute top-[30%] right-[20%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[140px] aurora-3" />
        <div className="absolute bottom-[20%] left-[30%] w-[400px] h-[400px] bg-orange-500/4 rounded-full blur-[120px] morph-blob" style={{ animationDelay: '-6s' }} />
      </div>

      {/* Grid dots */}
      <div className="absolute inset-0 grid-dots opacity-30" />

      {/* Floating decorative elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 2, duration: 2 }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-[15%] left-[10%] w-20 h-20 border border-purple-500/20 rounded-full float-slow" />
        <div className="absolute top-[25%] right-[15%] w-3 h-3 bg-pink-400/30 rounded-full float-med" />
        <div className="absolute bottom-[30%] left-[20%] w-2 h-2 bg-purple-400/40 rounded-full float-side" />
        <div className="absolute top-[60%] right-[10%] w-16 h-16 border border-pink-500/10 rounded-lg rotate-45 float-slow" style={{ animationDelay: '-3s' }} />
        <div className="absolute bottom-[15%] right-[25%] w-1 h-20 bg-gradient-to-b from-purple-500/20 to-transparent float-med" />
        <div className="absolute top-[40%] left-[5%] w-1 h-16 bg-gradient-to-b from-pink-500/10 to-transparent rotate-45 float-side" />
      </motion.div>

      <div ref={containerRef} className="relative z-10 max-w-6xl mx-auto px-6 text-center" style={{ perspective: 1200 }}>
        <motion.div style={{ rotateX: springRotateX, rotateY: springRotateY, transformStyle: 'preserve-3d' }}>

          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.5, duration: 1 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass-strong mb-10"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="text-sm text-gray-300 font-medium tracking-wide">Open to opportunities</span>
          </motion.div>

          {/* Name - letter by letter */}
          <div className="overflow-hidden mb-2 pb-4">
            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight">
              <span className="block text-white" style={{ perspective: 600 }}>
                {name1.split('').map((letter, i) => (
                  <motion.span
                    key={i}
                    custom={i}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-block"
                    style={{ transformOrigin: 'bottom center' }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            </h1>
          </div>
          <div className="mb-6 pb-4">
            <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight">
              <span className="block gradient-text" style={{ perspective: 600 }}>
                {name2.split('').map((letter, i) => (
                  <motion.span
                    key={i}
                    custom={i + name1.length}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-block"
                    style={{ transformOrigin: 'bottom center' }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            </h1>
          </div>

          {/* Role with scramble */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-400 font-light tracking-wide mb-4 font-mono"
          >
            <TextScramble text="Senior Network Engineer" delay={1800} />
          </motion.div>

          {/* Decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-24 h-[1px] mx-auto mb-10 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"
          />

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="flex justify-center gap-5 mb-20"
          >
            <MagneticButton
              href="#experience"
              className="group relative px-10 py-4 rounded-full overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 opacity-90 group-hover:opacity-100 transition-all duration-500" />
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 blur-2xl opacity-30 group-hover:opacity-50 transition-all duration-500" />
              <span className="absolute inset-[1px] bg-[#030014] rounded-full opacity-0 group-hover:opacity-0 transition-opacity" />
              <span className="relative text-white font-semibold tracking-wide text-sm">EXPLORE WORK</span>
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="group relative px-10 py-4 rounded-full overflow-hidden glass-strong"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-500/0 group-hover:from-purple-600/10 group-hover:to-pink-500/10 transition-all duration-500 rounded-full" />
              <span className="relative text-gray-300 group-hover:text-white font-semibold tracking-wide text-sm transition-colors">SAY HELLO</span>
            </MagneticButton>
          </motion.div>

          {/* Stats with animated counters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="flex justify-center gap-16 md:gap-24"
          >
            {[
              { value: '5+', label: 'Years Experience' },
              { value: '3', label: 'Industry Domains' },
              { value: '1000+', label: 'Users Supported' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.6 + i * 0.15, duration: 0.6 }}
                className="text-center group"
                data-cursor-hover
              >
                <div className="text-4xl md:text-5xl font-display font-bold gradient-text-subtle group-hover:scale-110 transition-transform duration-300">{stat.value}</div>
                <div className="text-xs text-gray-600 mt-2 tracking-widest uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[10px] tracking-[0.4em] text-gray-600 uppercase">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-gray-700 flex justify-center pt-1.5">
            <motion.div
              animate={{ y: [0, 6, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-0.5 h-1.5 rounded-full bg-purple-400"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
