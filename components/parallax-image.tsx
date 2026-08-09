'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

type ParallaxImageProps = {
  src: string
  alt: string
  className?: string
  /** vertical travel range in px */
  amount?: number
  rounded?: string
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  amount = 60,
  rounded = 'rounded-2xl',
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount])

  return (
    <div ref={ref} className={`group relative overflow-hidden ${rounded} ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className="h-[115%] w-full -translate-y-[7%] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </div>
  )
}
