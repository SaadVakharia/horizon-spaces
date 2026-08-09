'use client'

import { useRef, useState, useEffect, useMemo } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

export type SliderSectionConfig = {
  id: string
  scrollableHeight?: number // Optional manual scrollable height in vh (e.g. 4 for Journey)
  splitWeight?: number // Optional split duration in vh (default 1)
  render: (internalProgress: MotionValue<number>) => React.ReactNode
}

type Props = {
  sections: SliderSectionConfig[]
}

export function TopBottomSplitSlider({ sections }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [measuredHeights, setMeasuredHeights] = useState<Record<string, number>>({})
  const [windowHeight, setWindowHeight] = useState<number>(0)

  // Measure window height and section content heights on mount and resize
  useEffect(() => {
    const updateDimensions = () => {
      const vh = window.innerHeight
      setWindowHeight(vh)

      const newHeights: Record<string, number> = {}
      sections.forEach((sec) => {
        const el = document.getElementById(`slider-section-${sec.id}`)
        if (el) {
          newHeights[sec.id] = el.scrollHeight || el.offsetHeight
        }
      })
      setMeasuredHeights(newHeights)
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions)
    // Extra checks for fonts/images loading
    const timer = setTimeout(updateDimensions, 600)
    return () => {
      window.removeEventListener('resize', updateDimensions)
      clearTimeout(timer)
    }
  }, [sections])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  })

  // Calculate cumulative section bounds
  const { totalWeight, sectionBounds } = useMemo(() => {
    let total = 0
    const vh = windowHeight || 800

    const bounds = sections.map((sec) => {
      const splitWeight = sec.splitWeight ?? 1
      let scrollableVh = 0

      if (sec.scrollableHeight !== undefined) {
        scrollableVh = sec.scrollableHeight
      } else if (measuredHeights[sec.id]) {
        const contentH = measuredHeights[sec.id]
        scrollableVh = Math.max(0, (contentH - vh) / vh)
      }

      const start = total
      const scrollableEnd = start + scrollableVh
      const end = scrollableEnd + splitWeight
      total = end

      return {
        start,
        scrollableEnd,
        end,
        scrollableVh,
        splitWeight,
        contentHeight: measuredHeights[sec.id] || vh
      }
    })

    return { totalWeight: total || 1, sectionBounds: bounds }
  }, [sections, measuredHeights, windowHeight])

  const finalHeight = `${totalWeight * 100}vh`

  return (
    <div ref={containerRef} style={{ height: finalHeight }} className="relative bg-teal-deep">
      {/* Offscreen measurer to calculate natural section heights accurately */}
      <div className="pointer-events-none fixed -top-[9999px] left-0 w-full opacity-0">
        {sections.map((sec) => (
          <div id={`slider-section-${sec.id}`} key={`measure-${sec.id}`} className="w-full">
            {sec.render(new MotionValue(0))}
          </div>
        ))}
      </div>

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {sections.map((sec, i) => (
          <SectionRenderer
            key={sec.id}
            section={sec}
            bounds={sectionBounds[i]}
            prevBounds={i > 0 ? sectionBounds[i - 1] : null}
            index={i}
            isLast={i === sections.length - 1}
            globalProgress={scrollYProgress}
            totalWeight={totalWeight}
            windowHeight={windowHeight}
            zIndex={sections.length - i}
          />
        ))}
      </div>
    </div>
  )
}

function SectionRenderer({
  section,
  bounds,
  prevBounds,
  index,
  isLast,
  globalProgress,
  totalWeight,
  windowHeight,
  zIndex
}: {
  section: SliderSectionConfig
  bounds: { start: number; scrollableEnd: number; end: number; scrollableVh: number; splitWeight: number; contentHeight: number }
  prevBounds: { start: number; scrollableEnd: number; end: number; scrollableVh: number; splitWeight: number; contentHeight: number } | null
  index: number
  isLast: boolean
  globalProgress: MotionValue<number>
  totalWeight: number
  windowHeight: number
  zIndex: number
}) {
  const localP = useTransform(globalProgress, (p) => p * totalWeight)

  // Internal progress for custom components like Journey (0 to 1 during scrollable phase)
  const internalProgress = useTransform(localP, (p) => {
    if (p < bounds.start) return 0
    if (p >= bounds.scrollableEnd) return 1
    if (bounds.scrollableVh === 0) return 1
    return (p - bounds.start) / bounds.scrollableVh
  })

  // Vertical content translation (scrolls content up until the bottom of section reaches the bottom of the viewport)
  const contentY = useTransform(localP, (p) => {
    if (section.scrollableHeight !== undefined || bounds.scrollableVh === 0) return 0
    if (p <= bounds.start) return 0
    if (p >= bounds.scrollableEnd) return -(bounds.contentHeight - (windowHeight || 800))
    const progress = (p - bounds.start) / bounds.scrollableVh
    return -progress * (bounds.contentHeight - (windowHeight || 800))
  })

  // Split progress (0 to 1 during split phase, after reaching end of section)
  const splitProgress = useTransform(localP, (p) => {
    if (isLast) return 0
    if (p < bounds.scrollableEnd) return 0
    if (p >= bounds.end) return 1
    return (p - bounds.scrollableEnd) / bounds.splitWeight
  })

  // Reveal progress when being revealed by previous section (0 to 1)
  const revealProgress = useTransform(localP, (p) => {
    if (index === 0 || !prevBounds) return 1
    if (p < prevBounds.scrollableEnd) return 0
    if (p >= prevBounds.end) return 1
    return (p - prevBounds.scrollableEnd) / prevBounds.splitWeight
  })

  // Underlay section opacity & subtle zoom reveal
  const underlayOpacity = useTransform(revealProgress, [0, 1], [0, 1])
  const underlayScale = useTransform(revealProgress, [0, 1], [0.96, 1])

  // Splitting doors opacity fade out
  const splitOpacity = useTransform(splitProgress, [0, 0.7, 1], [1, 0.4, 0])

  const topY = useTransform(splitProgress, [0, 1], ['0vh', '-50vh'])
  const bottomY = useTransform(splitProgress, [0, 1], ['0vh', '50vh'])

  // Toggle display to avoid rendering offscreen sections
  const display = useTransform(localP, (p) => {
    if (prevBounds && p < prevBounds.scrollableEnd) return 'none'
    if (p >= bounds.end) return 'none'
    return 'block'
  })

  const content = useMemo(() => section.render(internalProgress), [section, internalProgress])

  return (
    <motion.div
      style={{
        zIndex,
        display,
        opacity: underlayOpacity,
        scale: underlayScale
      }}
      className="absolute inset-0 h-screen w-full overflow-hidden"
    >
      {/* Top Half */}
      <motion.div
        style={{
          y: topY,
          opacity: splitOpacity,
          clipPath: 'inset(0 0 calc(50% - 1px) 0)'
        }}
        className="absolute inset-0 h-screen w-full overflow-hidden"
      >
        <motion.div style={{ y: contentY }} className="min-h-screen w-full">
          {content}
        </motion.div>
      </motion.div>

      {/* Bottom Half */}
      <motion.div
        style={{
          y: bottomY,
          opacity: splitOpacity,
          clipPath: 'inset(calc(50% - 1px) 0 0)'
        }}
        className="absolute inset-0 h-screen w-full overflow-hidden"
      >
        <motion.div style={{ y: contentY }} className="min-h-screen w-full">
          {content}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
