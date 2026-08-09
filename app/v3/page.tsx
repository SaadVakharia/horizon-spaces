'use client'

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

import { LoaderV3 } from '@/components/loader-v3'
import { TopBottomSplitSlider, SliderSectionConfig } from '@/components/top-bottom-split-slider'

const sections: SliderSectionConfig[] = [
  {
    id: 'hero',
    weight: 1,
    render: () => <Hero />
  },
  {
    id: 'why-redevelopment',
    weight: 1,
    render: () => <WhyRedevelopment />
  },
  {
    id: 'journey',
    weight: 5, // Journey has horizontal scrolling, so it needs more scroll distance
    splitWeight: 1, // Last 1 unit of scroll is used for the split animation
    render: (progress) => <Journey progress={progress} />
  },
  {
    id: 'experience',
    weight: 1,
    render: () => <Experience />
  },
  {
    id: 'projects',
    weight: 1,
    render: () => <Projects />
  },
  {
    id: 'feasibility',
    weight: 1,
    render: () => <Feasibility />
  },
  {
    id: 'faqs',
    weight: 1,
    render: () => <Faqs />
  },
  {
    id: 'footer',
    weight: 1,
    render: () => <Footer />
  }
]

export default function Page() {
  return (
    <>
      <LoaderV3 />
      <SmoothScroll />
      <Navbar />
      <main>
        <TopBottomSplitSlider sections={sections} />
      </main>
    </>
  )
}
