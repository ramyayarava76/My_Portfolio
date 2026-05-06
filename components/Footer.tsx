'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <footer ref={ref} className="relative py-10 border-t border-white/[0.03]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div className="flex items-center gap-4">
            <span className="font-display text-xl font-bold gradient-text-subtle">RY</span>
            <span className="text-gray-700 text-xs">&copy; {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-8">
            {[
              { label: 'Email', href: 'mailto:ramyay0499@gmail.com' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/ramyasree-yarava' },
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ y: -2 }}
                data-cursor-hover
                className="text-gray-600 hover:text-white text-sm transition-all duration-300 hover:tracking-wider"
              >
                {link.label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
