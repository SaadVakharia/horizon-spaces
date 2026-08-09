'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const faqs = [
  {
    q: 'How long does a typical redevelopment take?',
    a: 'Most projects move from approval to handover within 30 to 42 months, depending on scale, statutory clearances and site conditions. We commit to transparent timelines from the outset.',
  },
  {
    q: 'What happens to residents during construction?',
    a: 'We manage temporary relocation end to end — including rent, deposits and logistics — so every family transitions comfortably and returns to a superior home.',
  },
  {
    q: 'Will we receive additional carpet area?',
    a: 'Yes. Redevelopment typically unlocks additional carpet area for members, alongside modern amenities and, in many cases, a corpus fund. Exact terms are detailed in the feasibility study.',
  },
  {
    q: 'How are approvals and legal formalities handled?',
    a: 'Our in-house teams manage all municipal, statutory and legal processes on the society’s behalf, keeping the committee informed at every milestone.',
  },
  {
    q: 'Is there any cost to the society for a feasibility study?',
    a: 'No. The initial feasibility assessment is complimentary and confidential, giving your committee a clear picture before any commitment is made.',
  },
]

function Item({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-ink/12">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start justify-between gap-4 py-6 text-left sm:items-center sm:py-7"
        aria-expanded={open}
      >
        <span className="flex items-baseline gap-3">
          <span className="shrink-0 font-sans text-xs text-bronze sm:text-sm">{String(index + 1).padStart(2, '0')}</span>
          <span className="font-serif text-lg text-ink sm:text-xl md:text-2xl">{q}</span>
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 text-bronze"
        >
          <Plus size={22} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 pl-8 text-sm leading-relaxed text-ink-soft sm:pb-7 sm:pl-10 sm:text-[15px]">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faqs() {
  return (
    <section id="faqs" className="relative flex min-h-screen flex-col justify-center bg-beige py-24 text-ink lg:py-36">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="mb-12 text-center">
          <Reveal>
            <span className="text-xs uppercase tracking-[0.24em] text-ink/50">
              Frequently Asked
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif text-3xl leading-[1.08] tracking-tight text-balance sm:text-4xl md:text-5xl">
              Questions, answered with clarity.
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="border-t border-ink/12">
            {faqs.map((f, i) => (
              <Item key={f.q} q={f.q} a={f.a} index={i} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
