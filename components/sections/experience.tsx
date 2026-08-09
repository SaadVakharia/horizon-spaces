'use client'

import { CountUp } from '@/components/count-up'
import { Reveal, RevealGroup, RevealItem } from '@/components/reveal'

const stats = [
  { to: 48, suffix: '+', label: 'Societies Redeveloped' },
  { to: 3200, suffix: '+', label: 'Families Rehoused' },
  { to: 12, suffix: '', label: 'Years of Expertise' },
  { to: 100, suffix: '%', label: 'On-time Handovers' },
]

export function Experience() {
  return (
    <section id="experience" className="relative flex min-h-screen flex-col justify-center bg-teal py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="mb-10 max-w-2xl sm:mb-16">
          <Reveal>
            <span className="text-[10px] uppercase tracking-[0.24em] text-bronze-soft sm:text-xs">
              Trusted Numbers
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 font-serif text-3xl leading-[1.1] tracking-tight text-cream text-balance sm:mt-6 sm:text-4xl md:text-5xl">
              A track record measured in communities, not just buildings.
            </h2>
          </Reveal>
        </div>

        {/* 2-col on mobile, 4-col on desktop */}
        <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-cream/10 bg-cream/10 lg:grid-cols-4">
          {stats.map((s) => (
            <RevealItem key={s.label} className="flex flex-col bg-teal p-5 sm:p-8 lg:p-10">
              <p className="font-serif text-3xl text-bronze-soft sm:text-4xl lg:text-6xl">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-[11px] leading-snug text-cream/65 sm:mt-3 sm:text-sm">{s.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
