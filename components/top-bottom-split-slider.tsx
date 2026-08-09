'use client'

import { useRef, useMemo } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

export type SliderSectionConfig = {
  id: string
  weight?: number // Total scroll units (default 1)
  splitWeight?: number // Units used for split transition at the end (default 1)
  render: (internalProgress: MotionValue<number>) => React.ReactNode
}

type Props = {
  sections: SliderSectionConfig[]
}

export function TopBottomSplitSlider({ sections }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Calculate cumulative weights
  const { totalWeight, sectionBounds } = useMemo(() => {
    let total = 0
    const bounds = sections.map((sec) => {
      const weight = sec.weight || 1
      const splitWeight = sec.splitWeight || 1
      const start = total
      const end = total + weight
      const splitStart = end - splitWeight
      total = end
      return { start, end, splitStart, splitWeight, internalWeight: weight - splitWeight }
    })
    return { totalWeight: total, sectionBounds: bounds }
  }, [sections])

  // We want the container height to be (totalWeight * 100)vh
  // Wait, if the last section doesn't split, we can subtract its splitWeight from total height.
  // Actually, we'll just let the user scroll to the end of the last section's internal scroll.
  const finalHeight = `${totalWeight * 100}vh`

  return (
    <div ref={containerRef} style={{ height: finalHeight }} className="relative bg-teal-deep">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Render all sections, from back to front (so front sections are visually on top) */}
        {sections.map((sec, i) => (
          <SectionRenderer 
            key={sec.id}
            section={sec}
            bounds={sectionBounds[i]}
            index={i}
            isLast={i === sections.length - 1}
            globalProgress={scrollYProgress}
            totalWeight={totalWeight}
            zIndex={sections.length - i} // higher z-index for earlier sections
          />
        ))}
      </div>
    </div>
  )
}

function SectionRenderer({ 
  section, 
  bounds, 
  index, 
  isLast, 
  globalProgress, 
  totalWeight,
  zIndex 
}: { 
  section: SliderSectionConfig
  bounds: { start: number, end: number, splitStart: number, splitWeight: number, internalWeight: number }
  index: number
  isLast: boolean
  globalProgress: MotionValue<number>
  totalWeight: number
  zIndex: number
}) {
  // Convert global progress to local unnormalized progress (0 to totalWeight)
  const localP = useTransform(globalProgress, (p) => p * totalWeight)

  // Internal progress: 0 to 1 during the internal scroll phase
  const internalProgress = useTransform(localP, (p) => {
    if (p < bounds.start) return 0
    if (p >= bounds.splitStart) return 1
    if (bounds.internalWeight === 0) return 1
    return (p - bounds.start) / bounds.internalWeight
  })

  // Split progress: 0 to 1 during the split phase
  const splitProgress = useTransform(localP, (p) => {
    if (isLast) return 0 // Last section never splits
    if (p < bounds.splitStart) return 0
    if (p >= bounds.end) return 1
    return (p - bounds.splitStart) / bounds.splitWeight
  })

  // Translate top and bottom halves based on split progress
  // y: 0 -> -50vh for top half
  // y: 0 -> 50vh for bottom half
  const topY = useTransform(splitProgress, [0, 1], ['0vh', '-50vh'])
  const bottomY = useTransform(splitProgress, [0, 1], ['0vh', '50vh'])
  
  // Fade out slightly when completely split, just to clean up (optional)
  const display = useTransform(splitProgress, (p) => p >= 1 ? 'none' : 'block')

  // We need to render the component.
  // We use useMemo to avoid re-rendering the children unnecessarily, but framer-motion handles MotionValues without re-renders.
  // Actually, we must evaluate section.render(internalProgress).
  const content = useMemo(() => section.render(internalProgress), [section, internalProgress])

  return (
    <motion.div style={{ zIndex, display }} className="absolute inset-0">
      {/* Top Half */}
      <motion.div 
        style={{ y: topY, clipPath: 'inset(0 0 50% 0)' }} 
        className="absolute inset-0"
      >
        {content}
      </motion.div>
      
      {/* Bottom Half */}
      <motion.div 
        style={{ y: bottomY, clipPath: 'inset(50% 0 0 0)' }} 
        className="absolute inset-0"
      >
        {content}
      </motion.div>
    </motion.div>
  )
}
