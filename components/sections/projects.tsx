'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const projects = [
  { img: '/images/project-1.png', name: 'The Meridian', location: 'Bandra West', tag: 'Residential Tower' },
  { img: '/images/project-2.png', name: 'Vantage Heights', location: 'Powai', tag: 'Mixed Use' },
  { img: '/images/project-3.png', name: 'Verde Gardens', location: 'Andheri', tag: 'Green Community' },
  { img: '/images/project-4.png', name: 'The Atrium', location: 'Worli', tag: 'Luxury Lobby' },
  { img: '/images/project-1.png', name: 'Solstice One', location: 'Juhu', tag: 'Sea-facing Homes' },
]

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null)
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false })

  const scrollBy = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' })
  }

  const onPointerDown = (e: React.PointerEvent) => {
    const el = trackRef.current
    if (!el) return
    drag.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft, moved: false }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const el = trackRef.current
    if (!el || !drag.current.active) return
    const dx = e.clientX - drag.current.startX
    if (Math.abs(dx) > 4) drag.current.moved = true
    el.scrollLeft = drag.current.scrollLeft - dx
  }
  const endDrag = () => {
    drag.current.active = false
  }

  return (
    <section id="projects" className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-teal-deep py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="text-xs uppercase tracking-[0.24em] text-bronze-soft">
                Projects &amp; Experience
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif text-3xl leading-[1.08] tracking-tight text-cream text-balance sm:text-4xl lg:text-6xl">
                Landmarks shaped with intent.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <div className="hidden gap-3 md:flex">
              <button
                onClick={() => scrollBy(-1)}
                className="grid h-12 w-12 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:border-bronze hover:text-bronze"
                aria-label="Previous projects"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={() => scrollBy(1)}
                className="grid h-12 w-12 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:border-bronze hover:text-bronze"
                aria-label="Next projects"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          className="flex cursor-grab touch-pan-y gap-6 overflow-x-auto pb-4 select-none active:cursor-grabbing scrollbar-none"
        >
          {projects.map((p, i) => (
            <motion.article
              key={`${p.name}-${i}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
              className="group w-[75vw] shrink-0 sm:w-[320px] md:w-[380px]"
            >
              <div className="relative aspect-3/4 overflow-hidden rounded-2xl">
                <img
                  src={p.img || '/placeholder.svg'}
                  alt={`${p.name}, ${p.location}`}
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-teal-deep/80 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-full glass px-3 py-1 text-xs text-cream">
                  {p.tag}
                </span>
                <div className="absolute inset-x-5 bottom-5">
                  <h3 className="font-serif text-2xl text-cream">{p.name}</h3>
                  <p className="mt-1 text-sm text-cream/70">{p.location}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-4 text-xs text-cream/40 md:hidden">Swipe to explore</p>
        <p className="mt-4 hidden text-sm text-cream/50 md:block">Drag to explore</p>
      </div>
    </section>
  )
}
