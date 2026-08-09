'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function LoaderV2() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    // Animate progress from 0 → 100 over ~1.6s
    const start = performance.now()
    const duration = 1600

    const raf = (now: number) => {
      const elapsed = now - start
      const pct = Math.min(Math.round((elapsed / duration) * 100), 100)
      setProgress(pct)

      if (pct < 100) {
        requestAnimationFrame(raf)
      } else {
        // Short pause at 100, then slide the curtain up
        setTimeout(() => {
          setVisible(false)
          setTimeout(() => {
            document.body.style.overflow = ''
          }, 1000)
        }, 300)
      }
    }

    requestAnimationFrame(raf)

    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader-v2"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-teal-deep"
        >
          {/* Subtle grid texture */}
          <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(var(--cream) 1px, transparent 1px), linear-gradient(90deg, var(--cream) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />

          {/* Logo mark */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="flex flex-col items-center gap-8"
          >
            <img src="/logo-gradient.svg" alt="Horizon Spaces" className="h-12 w-auto sm:h-16" />

            {/* Progress track */}
            <div className="relative w-40 sm:w-56">
              {/* Track */}
              <div className="h-px w-full bg-cream/15" />
              {/* Fill */}
              <motion.div
                className="absolute inset-y-0 left-0 h-px bg-bronze"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Counter */}
            <p className="font-sans text-xs tabular-nums tracking-[0.3em] text-cream/40">
              {String(progress).padStart(3, '0')}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
