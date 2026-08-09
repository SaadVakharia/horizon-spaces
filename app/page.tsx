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

export default function Page() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <Navbar />
      <main>
        <Hero />
        <WhyRedevelopment />
        <Journey />
        <Experience />
        <Projects />
        <Feasibility />
        <Faqs />
        <Footer />
      </main>
    </>
  )
}
