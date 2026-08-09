'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const steps = [
  { id: '01', title: 'Initial Discussion', desc: "Understanding your society's unique needs, challenges, and vision for the future." },
  { id: '02', title: 'Site Visit', desc: 'A comprehensive physical analysis of the existing structure and development plot.' },
  { id: '03', title: 'Document Collection', desc: 'Gathering all necessary property, legal, and municipal records for due diligence.' },
  { id: '04', title: 'Feasibility Study', desc: 'Evaluating the technical, regulatory, and architectural development potential.' },
  { id: '05', title: 'Financial Evaluation', desc: 'Structuring a highly transparent, secure, and commercially viable proposal.' },
  { id: '06', title: 'Society Presentation', desc: 'Presenting the comprehensive redevelopment plan and answering all member queries.' },
  { id: '07', title: 'Developer Selection', desc: 'Formal approval, voting, and appointment by the housing society members.' },
  { id: '08', title: 'Development Agreement', desc: 'Drafting and executing transparent, legally binding contracts protecting your interests.' },
  { id: '09', title: 'Government Approvals', desc: 'Securing all mandatory municipal, environmental, and state regulatory clearances.' },
  { id: '10', title: 'Construction', desc: 'Executing the build with uncompromising quality, safety, and architectural precision.' },
  { id: '11', title: 'Possession', desc: 'Handing over the keys to your luxurious, sustainable, and modern new home.' },
]

type JourneyProps = {
  progress?: MotionValue<number>
}

export function Journey({ progress }: JourneyProps = {}) {
  const targetRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  })

  const activeProgress = progress || scrollYProgress

  const x = useTransform(activeProgress, [0, 1], ["calc(0% + 0vw)", "calc(-100% + 100vw)"])

  return (
    <>
      {/* Desktop: Horizontal scroll section */}
      <section ref={targetRef} className={`relative hidden ${progress ? 'h-screen' : 'h-[500vh]'} bg-teal-deep md:block`}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-10 px-20">
            {/* Intro */}
            <div className="flex w-112.5 shrink-0 flex-col justify-center">
              <h2 className="font-serif text-5xl text-cream lg:text-7xl">
                The<br />
                <span className="font-light italic text-bronze-soft">Redevelopment</span><br />
                Journey
              </h2>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-cream/75">
                A transparent, 11-step process designed to build trust, eliminate uncertainty, and deliver architectural excellence from concept to keys.
              </p>
              <div className="mt-12 flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-bronze">
                <span>Scroll to explore</span>
                <motion.div
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowRight size={16} />
                </motion.div>
              </div>
            </div>

            {/* Step Cards */}
            {steps.map((step) => (
              <div
                key={step.id}
                className="group glass relative flex h-105 w-[320px] shrink-0 flex-col justify-between rounded-4xl border border-cream/10 p-8 transition-colors duration-500 hover:border-bronze/40 hover:bg-cream/2"
              >
                <div className="font-serif text-8xl font-light text-cream/5 transition-colors duration-500 group-hover:text-bronze/20">
                  {step.id}
                </div>
                <div>
                  <div className="mb-4 h-px w-12 bg-bronze/40 transition-all duration-500 group-hover:w-full group-hover:bg-bronze" />
                  <h3 className="font-serif text-2xl tracking-wide text-cream">{step.title}</h3>
                  <p className="mt-4 text-sm leading-loose text-cream/60 transition-colors duration-300 group-hover:text-cream/90">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}

            <div className="w-[20vw] shrink-0" />
          </motion.div>
        </div>
      </section>

      {/* Mobile: Vertical stacked layout */}
      <section id="journey" className="relative bg-teal-deep py-16 md:hidden">
        <div className="mx-auto max-w-lg px-5">

          {/* Animated header */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-[10px] uppercase tracking-[0.2em] text-bronze"
          >
            The Redevelopment Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="mt-3 font-serif text-3xl leading-[1.1] text-cream"
          >
            The<br />
            <span className="font-light italic text-bronze-soft">Redevelopment</span><br />
            Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
            className="mt-3 text-sm leading-loose text-cream/60"
          >
            A transparent, 11-step process designed to build trust, eliminate uncertainty, and deliver architectural excellence from concept to keys.
          </motion.p>

          <div className="relative mt-10">
            {/* Vertical track line */}
            <div className="absolute left-5 top-0 h-full w-px bg-cream/8" />

            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
                className="relative flex gap-5 pb-9"
              >
                {/* Number bubble */}
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                  className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-bronze/40 bg-teal-deep text-xs font-medium text-bronze"
                >
                  {step.id}
                </motion.div>
                <div className="pt-1.5">
                  <h3 className="font-serif text-lg leading-tight text-cream">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/55">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
