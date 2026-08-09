'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const fields = [
  { name: 'society', label: 'Society Name', type: 'text' },
  { name: 'name', label: 'Your Name', type: 'text' },
  { name: 'email', label: 'Email Address', type: 'email' },
  { name: 'phone', label: 'Phone Number', type: 'tel' },
  { name: 'location', label: 'Location', type: 'text' },
  { name: 'units', label: 'Number of Units', type: 'number' },
]

export function Feasibility() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="feasibility" className="relative flex min-h-screen flex-col justify-center bg-teal-deep py-16 sm:py-24 lg:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <span className="text-xs uppercase tracking-[0.24em] text-bronze-soft">
                Society Feasibility
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-4 font-serif text-3xl leading-[1.1] tracking-tight text-cream text-balance sm:mt-6 sm:text-4xl md:text-5xl">
                Discover your society&apos;s potential.
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 text-sm leading-loose text-cream/65 sm:mt-6 sm:text-lg">
                Share a few details and our team will prepare a confidential, no-obligation
                feasibility assessment tailored to your building.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[320px] flex-col items-start justify-center rounded-2xl border border-cream/12 p-10"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-bronze text-primary-foreground">
                    <Check size={26} />
                  </span>
                  <h3 className="mt-6 font-serif text-3xl text-cream">Thank you.</h3>
                  <p className="mt-3 max-w-sm text-cream/65">
                    Your details are with us. A Horizon Spaces advisor will reach out within
                    two business days.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSubmitted(true)
                  }}
                  className="grid grid-cols-2 gap-x-5 gap-y-6 sm:gap-x-8 sm:gap-y-9"
                >
                  {fields.map((f) => (
                    <div key={f.name} className="group relative">
                      <input
                        id={f.name}
                        name={f.name}
                        type={f.type}
                        required
                        placeholder=" "
                        className="peer w-full border-b border-cream/25 bg-transparent pb-1.5 pt-4 text-sm text-cream outline-none transition-colors focus:border-bronze sm:pb-2 sm:pt-5 sm:text-base"
                      />
                      <label
                        htmlFor={f.name}
                        className="pointer-events-none absolute left-0 top-4 text-xs text-cream/55 transition-all duration-200 peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-bronze-soft peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[10px] sm:top-5 sm:text-sm"
                      >
                        {f.label}
                      </label>
                    </div>
                  ))}

                  <div className="group relative col-span-2 hidden sm:block">
                    <textarea
                      id="message"
                      name="message"
                      rows={2}
                      placeholder=" "
                      className="peer w-full resize-none border-b border-cream/25 bg-transparent pb-2 pt-5 text-cream outline-none transition-colors focus:border-bronze"
                    />
                    <label
                      htmlFor="message"
                      className="pointer-events-none absolute left-0 top-5 text-cream/55 transition-all duration-200 peer-focus:top-0 peer-focus:text-xs peer-focus:text-bronze-soft peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs"
                    >
                      Anything we should know?
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="group col-span-2 mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-bronze px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-bronze-soft sm:mt-2 sm:px-8 sm:py-4"
                  >
                    Request Assessment
                    <ArrowUpRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
