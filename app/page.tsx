import Link from 'next/link'
import { Header } from '@/components/wexlogic/Header'
import dynamic from 'next/dynamic'
import { ScrollReveal } from '@/components/wexlogic/ScrollReveal'
import { HeroSection } from '@/components/wexlogic/HeroSection'

const ProcessSection = dynamic(() => import('@/components/wexlogic/ProcessSection').then(mod => mod.ProcessSection))
const Ticker = dynamic(() => import('@/components/wexlogic/Ticker').then(mod => mod.Ticker))
const ServicesSection = dynamic(() => import('@/components/wexlogic/ServicesSection').then(mod => mod.ServicesSection))
const WorkSection = dynamic(() => import('@/components/wexlogic/WorkSection').then(mod => mod.WorkSection))
const TestimonialsSection = dynamic(() => import('@/components/wexlogic/TestimonialsSection').then(mod => mod.TestimonialsSection))
const CTABanner = dynamic(() => import('@/components/wexlogic/CTABanner').then(mod => mod.CTABanner))
const Footer = dynamic(() => import('@/components/wexlogic/Footer').then(mod => mod.Footer))
import { getProjects, getServices } from '@/lib/db'

export const metadata = {
  title: { absolute: 'WexLogic | Social Media Marketing & Web Development Agency' },
  description: 'WexLogic is a social media marketing and web development agency: reels, event creatives, Meta ads, SEO, CGI ads, branding, websites, apps and CRMs.',
  alternates: {
    canonical: 'https://wexlogic.com'
  }
}

// Real projects pinned on the hero "studio wall"
const STUDIO_WALL = [
  { slug: 'cgi-vfx-ads', thumb: '/studio-wall/cgi-vfx.webp' },
  { slug: 'reels', thumb: '/studio-wall/reels.webp', previewVideo: '/reels/garba-utsav-poster-reveal.mp4' },
  { slug: 'social-media-creatives', thumb: '/studio-wall/social-creatives.webp' },
  { slug: 'enterprise-crm-platform', thumb: '/studio-wall/crm.webp' },
]

function getStudioWall() {
  const projects = getProjects()
  return STUDIO_WALL.flatMap(({ slug, ...rest }) => {
    const project = projects.find(p => p.slug === slug)
    return project ? [{ project, ...rest }] : []
  })
}

export default function HomePage() {
  return (
    <main style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />

      {/* HERO SECTION */}
      <HeroSection wall={getStudioWall()} />

      {/* PROCESS SECTION */}
      <ScrollReveal>
        <ProcessSection />
      </ScrollReveal>

      {/* TICKER MARQUEE */}
      <Ticker />

      {/* SERVICES SECTION */}
      <ScrollReveal>
        <ServicesSection services={getServices()} featuredOnly={true} />
      </ScrollReveal>

      {/* WORK / PORTFOLIO SECTION */}
      <WorkSection projects={getProjects()} featuredOnly={true} />

      {/* TESTIMONIALS SECTION */}
      <ScrollReveal>
        <TestimonialsSection />
      </ScrollReveal>

      {/* CTA BANNER */}
      <ScrollReveal>
        <div id="contact">
          <CTABanner
            primaryLabel="Book Free Call"
            primaryHref="/contact"
            secondaryLabel="View Portfolio"
            secondaryHref="/work"
          />
        </div>
      </ScrollReveal>

      {/* FOOTER */}
      <Footer />
    </main>
  )
}
