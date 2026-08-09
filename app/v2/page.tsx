import { SmoothScroll } from '@/components/smooth-scroll'
import { SidebarNav } from '@/components/sidebar-nav'
import { LoaderV2 } from '@/components/loader-v2'
import { Hero } from '@/components/sections/hero'
import { WhyRedevelopment } from '@/components/sections/why-redevelopment'
import { Journey } from '@/components/sections/journey'
import { Experience } from '@/components/sections/experience'
import { Projects } from '@/components/sections/projects'
import { Feasibility } from '@/components/sections/feasibility'
import { Faqs } from '@/components/sections/faqs'
import { Footer } from '@/components/sections/footer'

export default function Page() {
  return (
    <>
      <LoaderV2 />
      <SmoothScroll />
      {/* Sidebar nav replaces the top navbar in v2 */}
      <SidebarNav />
      {/* pt-16 on mobile for top bar; pl-14 pr-14 on md+ for sidebars */}
      <main className="pt-16 md:pt-0 md:pl-14 md:pr-14">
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
