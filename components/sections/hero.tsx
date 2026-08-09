'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const easing = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      {/* Background image with load zoom-out */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: easing }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero.png"
          alt="Luxury modern residential tower at golden hour"
          className="h-full w-full object-cover object-center"
        />
        {/* Stronger overlay on mobile for legibility */}
        <div className="absolute inset-0 bg-teal-deep/60 md:bg-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-teal-deep via-teal-deep/50 to-teal-deep/30" />
        <div className="absolute inset-0 bg-linear-to-r from-teal-deep/90 to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-16 pt-24 lg:px-10 lg:pt-32">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: easing, delay: 0.6 }}
          className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-cream/20 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-cream/80 sm:px-4 sm:text-[10px]"
        >
          <span className="h-1 w-1 rounded-full bg-bronze" />
          Luxury Redevelopment Specialists
        </motion.span>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: easing, delay: 0.7 }}
            className="max-w-4xl font-serif font-light text-[2.4rem] leading-[1.05] tracking-tight text-cream text-balance sm:text-5xl lg:text-8xl"
          >
            Building Tomorrow&apos;s Landmarks.
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: easing, delay: 0.9 }}
          className="mt-5 max-w-md text-sm leading-loose text-cream/70 sm:text-base lg:text-lg"
        >
          Transforming ageing housing societies into modern, sustainable communities —
          designed with precision, delivered with trust.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: easing, delay: 1.1 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
        >
          <a
            href="#feasibility"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-bronze-soft sm:px-8"
          >
            Book a Consultation
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-6 py-3.5 text-sm font-medium text-cream transition-colors duration-300 hover:border-cream/60 sm:px-8"
          >
            View Our Projects
          </a>
        </motion.div>
      </div>
    </section>
  )
}
