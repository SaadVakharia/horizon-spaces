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
    splitWeight: 1,
    render: () => <Hero />
  },
  {
    id: 'why-redevelopment',
    splitWeight: 1,
    render: () => <WhyRedevelopment />
  },
  {
    id: 'journey',
    scrollableHeight: 4, // 400vh for horizontal card scrolling
    splitWeight: 1,
    render: (progress) => <Journey progress={progress} />
  },
  {
    id: 'experience',
    splitWeight: 1,
    render: () => <Experience />
  },
  {
    id: 'projects',
    splitWeight: 1,
    render: () => <Projects />
  },
  {
    id: 'feasibility',
    splitWeight: 1,
    render: () => <Feasibility />
  },
  {
    id: 'faqs',
    splitWeight: 1,
    render: () => <Faqs />
  },
  {
    id: 'footer',
    splitWeight: 1,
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
