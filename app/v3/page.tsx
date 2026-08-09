import { SmoothScroll } from '@/components/smooth-scroll'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/sections/hero'
import { WhyRedevelopment } from '@/components/sections/why-redevelopment'
import { Journey } from '@/components/sections/journey'
import { Experience } from '@/components/sections/experience'
import { Projects } from '@/components/sections/projects'
import { Feasibility } from '@/components/sections/feasibility'
import { Faqs } from '@/components/sections/faqs'
import { Footer } from '@/components/sections/footer'

import { Loader } from '@/components/loader'
import { SectionSplitReveal } from '@/components/section-split-reveal'

export default function Page() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <Navbar />
      <main>
        {/* The loader acts as the split reveal for the Hero section */}
        <Hero />
        <SectionSplitReveal panelColor="bg-teal-deep">
          <WhyRedevelopment />
        </SectionSplitReveal>
        <SectionSplitReveal panelColor="bg-teal-deep">
          <Journey />
        </SectionSplitReveal>
        <SectionSplitReveal panelColor="bg-teal-deep">
          <Experience />
        </SectionSplitReveal>
        <SectionSplitReveal panelColor="bg-teal-deep">
          <Projects />
        </SectionSplitReveal>
        <SectionSplitReveal panelColor="bg-teal-deep">
          <Feasibility />
        </SectionSplitReveal>
        <SectionSplitReveal panelColor="bg-teal-deep">
          <Faqs />
        </SectionSplitReveal>
        <SectionSplitReveal panelColor="bg-teal-deep">
          <Footer />
        </SectionSplitReveal>
      </main>
    </>
  )
}

