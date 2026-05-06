'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const { scrollY } = useScroll()
  const prevScroll = useState(0)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = prevScroll[0]
    if (latest > previous && latest > 200) {
      setHidden(true)
    } else {
      setHidden(false)
    }
    prevScroll[0] = latest
    setScrolled(latest > 50)
  })

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['contact', 'experience', 'skills', 'about', 'hero']
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 300) {
          setActiveSection(id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed w-full z-[100] transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className={`max-w-7xl mx-auto px-6 ${scrolled ? 'mx-4 md:mx-auto' : ''}`}>
        <div className={`flex items-center justify-between ${scrolled ? 'glass-strong rounded-2xl px-6 py-2' : ''}`}>
          <a href="#hero" className="relative group" data-cursor-hover>
            <motion.span
              whileHover={{ scale: 1.1 }}
              className="font-display text-2xl font-bold gradient-text-subtle inline-block"
            >
              RY
            </motion.span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.name}
                  href={link.href}
                  data-cursor-hover
                  className="relative px-4 py-2 text-sm font-medium transition-colors duration-300"
                >
                  <span className={`relative z-10 ${isActive ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
                    {link.name}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.04] border border-white/[0.06]"
                      style={{ boxShadow: '0 0 20px rgba(139,92,246,0.05)' }}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              )
            })}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-8 h-8 flex items-center justify-center"
            data-cursor-hover
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                className="block w-6 h-[1.5px] bg-white origin-center"
              />
              <motion.span
                animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                className="block w-6 h-[1.5px] bg-white"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                className="block w-6 h-[1.5px] bg-white origin-center"
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass-strong mt-2 mx-4 rounded-2xl overflow-hidden"
          >
            <div className="py-5 px-6 flex flex-col gap-1">
              {links.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setIsOpen(false)}
                  className={`py-3 text-lg font-medium transition-colors ${
                    activeSection === link.id ? 'text-white' : 'text-gray-400'
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
