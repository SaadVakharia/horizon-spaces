'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

type SectionSplitRevealProps = {
  children: ReactNode
  className?: string
  panelColor?: string
}

export function SectionSplitReveal({ 
  children, 
  className = '',
  panelColor = 'bg-teal-deep'
}: SectionSplitRevealProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Content */}
      {children}

      {/* Left Panel */}
      <motion.div
        className={`absolute inset-y-0 left-0 z-[40] ${panelColor} border-r border-cream/10`}
        initial={{ width: '50%' }}
        whileInView={{ width: '0%' }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      />
      
      {/* Right Panel */}
      <motion.div
        className={`absolute inset-y-0 right-0 z-[40] ${panelColor} border-l border-cream/10`}
        initial={{ width: '50%' }}
        whileInView={{ width: '0%' }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
      />
    </div>
  )
}
