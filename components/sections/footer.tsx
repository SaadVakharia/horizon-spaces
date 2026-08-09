'use client'

import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const socials = ['Instagram', 'LinkedIn', 'Behance']
const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Redevelopment', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Feasibility', href: '#feasibility' },
]

export function Footer() {
  return (
    <footer className="relative flex min-h-screen flex-col justify-between bg-teal-deep pt-16 sm:pt-24 lg:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-bronze-soft">Let&apos;s begin</p>
          <a
            href="#feasibility"
            className="group mt-4 flex flex-wrap items-center gap-3 font-serif text-3xl leading-[1.1] tracking-tight text-cream text-balance sm:mt-6 sm:gap-4 sm:text-5xl lg:text-8xl"
          >
            Let&apos;s Work Together
            <span className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 text-cream transition-all duration-300 group-hover:bg-bronze group-hover:text-primary-foreground sm:h-14 sm:w-14 lg:h-20 lg:w-20">
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
            </span>
          </a>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-cream/12 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-16">
          {/* Brand Col */}
          <div className="col-span-2 flex flex-col justify-start lg:col-span-1">
            <div className="flex h-5 items-center">
              <img src="/logo-gradient.svg" alt="Horizon Spaces" className="h-6.5 w-auto opacity-90 sm:h-7" />
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-cream/55 sm:text-sm">
              Luxury redevelopment specialists building tomorrow&apos;s landmarks, one community at a time.
            </p>
          </div>

          {/* Explore Col */}
          <div className="col-span-1">
            <p className="text-xs uppercase tracking-wider text-cream/45">Explore</p>
            <ul className="mt-4 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-xs text-cream/75 transition-colors hover:text-bronze sm:text-sm">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Col */}
          <div className="col-span-1">
            <p className="text-xs uppercase tracking-wider text-cream/45">Follow</p>
            <ul className="mt-4 space-y-3">
              {socials.map((s) => (
                <li key={s}>
                  <a
                    href="#"
                    className="group inline-flex items-center gap-1 text-xs text-cream/75 transition-colors hover:text-bronze sm:text-sm"
                  >
                    {s}
                    <ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1">
            <p className="text-xs uppercase tracking-wider text-cream/45">Contact</p>
            <ul className="mt-4 space-y-3 text-xs text-cream/75 sm:text-sm">
              <li>
                <a href="mailto:hello@horizonspaces.com" className="transition-colors hover:text-bronze">
                  hello@horizonspaces.com
                </a>
              </li>
              <li>
                <a href="tel:+912200000000" className="transition-colors hover:text-bronze">
                  +91 22 0000 0000
                </a>
              </li>
              <li className="text-cream/55">Nariman Point, Mumbai 400021</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/12 py-8 text-xs text-cream/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Horizon Spaces. All rights reserved.</p>
          <p>Designed for a premium redevelopment experience.</p>
        </div>
      </div>
    </footer>
  )
}
