'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { AlignRight, X, ArrowLeft } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Redevelopment', href: '#journey' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Feasibility', href: '#feasibility' },
]

export function SidebarNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      {/* ── MOBILE TOP BAR (hidden on md+) ───────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-teal-deep px-5 py-4 md:hidden"
      >
        <a href="#home" aria-label="Home">
          <img src="/logo-only.svg" alt="Horizon Spaces" className="h-7 w-auto opacity-90" />
        </a>
        <button
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="text-bronze transition-colors hover:text-bronze-soft"
        >
          {menuOpen ? <X size={20} /> : <AlignRight size={20} />}
        </button>

        {/* Bottom progress bar on mobile */}
        <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-bronze/15">
          <motion.div
            className="absolute top-0 left-0 h-full w-full origin-left bg-bronze"
            style={{ scaleX: scaleY }}
          />
        </div>
      </motion.header>

      {/* ── LEFT PANEL (desktop only) ───────────────────────── */}
      <motion.aside
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-y-0 left-0 z-50 hidden w-14 flex-col items-center justify-between bg-teal-deep py-6 md:flex"
      >
        {/* Logo mark */}
        <a href="#home" aria-label="Home">
          <img src="/logo-only.svg" alt="Horizon Spaces" className="h-7 w-auto opacity-90 transition-opacity hover:opacity-100" />
        </a>

        {/* Back arrow at bottom */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-cream/40 transition-colors hover:text-cream"
          aria-label="Scroll to top"
        >
          <ArrowLeft size={18} />
        </button>

        {/* Right-edge progress line */}
        <div className="absolute inset-y-0 right-0 w-px overflow-hidden bg-bronze/15">
          <motion.div
            className="absolute top-0 left-0 w-full origin-top bg-bronze"
            style={{ scaleY, height: '100%' }}
          />
        </div>
      </motion.aside>

      {/* ── RIGHT PANEL (desktop only) ──────────────────────── */}
      <motion.aside
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed inset-y-0 right-0 z-50 hidden w-14 flex-col items-center justify-start bg-teal-deep py-6 md:flex"
      >
        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="text-bronze transition-colors hover:text-bronze-soft"
        >
          {menuOpen ? <X size={20} /> : <AlignRight size={20} />}
        </button>

        {/* Left-edge progress line */}

        <div className="absolute inset-y-0 left-0 w-px overflow-hidden bg-bronze/15">
          <motion.div
            className="absolute top-0 left-0 w-full origin-top bg-bronze"
            style={{ scaleY, height: '100%' }}
          />
        </div>
      </motion.aside>

      {/* ── FULLSCREEN MENU OVERLAY ─────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-teal-deep"
          >
            {/* Grid texture */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  'linear-gradient(var(--cream) 1px, transparent 1px), linear-gradient(90deg, var(--cream) 1px, transparent 1px)',
                backgroundSize: '60px 60px',
              }}
            />

            <nav className="relative z-10 flex flex-col items-center gap-5">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.07 }}
                  className="font-serif text-4xl tracking-tight text-cream transition-colors hover:text-bronze sm:text-6xl"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#feasibility"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.15 + links.length * 0.07 }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-bronze px-8 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-bronze-soft"
              >
                Book Consultation
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
