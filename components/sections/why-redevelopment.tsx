'use client'

import { ShieldCheck, Leaf, Ruler, TrendingUp } from 'lucide-react'
import { Reveal, RevealGroup, RevealItem } from '@/components/reveal'
import { ParallaxImage } from '@/components/parallax-image'

const benefits = [
  {
    icon: TrendingUp,
    title: 'Enhanced Value',
    body: 'Unlock the true worth of your land with larger, future-ready homes and premium amenities.',
  },
  {
    icon: ShieldCheck,
    title: 'Structural Safety',
    body: 'Replace ageing structures with earthquake-resilient, code-compliant modern engineering.',
  },
  {
    icon: Leaf,
    title: 'Sustainable Living',
    body: 'Energy-efficient design, green landscapes and smart systems built for the next generation.',
  },
  {
    icon: Ruler,
    title: 'Transparent Process',
    body: 'Clear agreements, fair space allocation and disciplined timelines from day one.',
  },
]

export function WhyRedevelopment() {
  return (
    <section id="about" className="relative flex min-h-screen flex-col justify-center bg-beige py-16 text-ink sm:py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left — text block */}
          <div className="flex flex-col justify-center">
            <Reveal>
              <span className="text-[10px] uppercase tracking-[0.24em] text-ink/50 sm:text-xs">
                Why Redevelopment
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 font-serif text-3xl leading-[1.1] tracking-tight text-balance sm:mt-6 sm:text-4xl lg:text-6xl">
                A new life for the places you call home.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-md text-sm leading-loose text-ink-soft sm:mt-8 sm:text-base lg:text-lg">
                Redevelopment is more than construction — it is a careful reimagining of
                community, comfort and long-term value. We partner with societies to turn
                dated buildings into landmarks that residents are proud to own.
              </p>
            </Reveal>
            {/* Image only shows on desktop where it fills left col */}
            <Reveal delay={0.24}>
              <div className="mt-8 hidden overflow-hidden rounded-2xl lg:block">
                <ParallaxImage
                  src="/images/about.png"
                  alt="Detail of a modern bronze and glass facade"
                  className="aspect-[16/10]"
                  amount={40}
                />
              </div>
            </Reveal>
          </div>

          {/* Right — benefit cards, SINGLE column on mobile */}
          <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:pt-16">
            {benefits.map((b) => (
              <RevealItem
                key={b.title}
                className="flex flex-row items-start gap-5 rounded-2xl border border-ink/8 bg-cream p-6 transition-colors duration-300 hover:border-bronze/50 sm:flex-col sm:gap-0 sm:p-7"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-deep text-bronze-soft sm:h-12 sm:w-12">
                  <b.icon size={20} />
                </span>
                <div className="sm:mt-6">
                  <h3 className="font-serif text-xl sm:text-2xl">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:mt-3 sm:text-[15px]">{b.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Mobile-only image below cards */}
          <Reveal>
            <div className="overflow-hidden rounded-2xl lg:hidden">
              <ParallaxImage
                src="/images/about.png"
                alt="Detail of a modern bronze and glass facade"
                className="aspect-[16/9]"
                amount={20}
              />
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}
