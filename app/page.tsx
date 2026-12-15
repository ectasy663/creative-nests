import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { Header } from '@/components/wexlogic/Header'
import { HeroSection } from '@/components/wexlogic/HeroSection'
import { ScrollReveal } from '@/components/wexlogic/ScrollReveal'
import { DirectAnswerSection } from '@/components/wexlogic/DirectAnswerSection'
import { FAQSection } from '@/components/wexlogic/FAQSection'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { getProjects, getServices } from '@/lib/db'
import { homeDirectAnswer, homeFaqData } from '@/lib/faq'
import {
  BRAND,
  BRAND_DESCRIPTION,
  BRAND_TAGLINE,
  OG_IMAGE_URL,
  SITE_URL,
  faqPageNode,
  pageGraphLd,
} from '@/lib/seo'

const ProcessSection = dynamic(() =>
  import('@/components/wexlogic/ProcessSection').then((mod) => mod.ProcessSection)
)
const Ticker = dynamic(() => import('@/components/wexlogic/Ticker').then((mod) => mod.Ticker))
const ServicesSection = dynamic(() =>
  import('@/components/wexlogic/ServicesSection').then((mod) => mod.ServicesSection)
)
const WorkSection = dynamic(() =>
  import('@/components/wexlogic/WorkSection').then((mod) => mod.WorkSection)
)
const TestimonialsSection = dynamic(() =>
  import('@/components/wexlogic/TestimonialsSection').then((mod) => mod.TestimonialsSection)
)
const CTABanner = dynamic(() =>
  import('@/components/wexlogic/CTABanner').then((mod) => mod.CTABanner)
)
const Footer = dynamic(() => import('@/components/wexlogic/Footer').then((mod) => mod.Footer))

export const metadata: Metadata = {
  title: { absolute: `${BRAND} | ${BRAND_TAGLINE}` },
  description: BRAND_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${BRAND} | ${BRAND_TAGLINE}`,
    description: BRAND_DESCRIPTION,
    url: SITE_URL,
    type: 'website',
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `${BRAND} — ${BRAND_TAGLINE}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND} | ${BRAND_TAGLINE}`,
    description: BRAND_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
}

// Real projects pinned on the hero "studio wall"
const STUDIO_WALL = [
  { slug: 'cgi-vfx-ads', thumb: '/studio-wall/cgi-vfx.webp' },
  {
    slug: 'reels',
    thumb: '/studio-wall/reels.webp',
    previewVideo: '/reels/garba-utsav-poster-reveal.mp4',
  },
  { slug: 'social-media-creatives', thumb: '/studio-wall/social-creatives.webp' },
  { slug: 'enterprise-crm-platform', thumb: '/studio-wall/crm.webp' },
]

function getStudioWall() {
  const projects = getProjects()
  return STUDIO_WALL.flatMap(({ slug, ...rest }) => {
    const project = projects.find((p) => p.slug === slug)
    return project ? [{ project, ...rest }] : []
  })
}

export default function HomePage() {
  const structuredData = pageGraphLd([faqPageNode(homeFaqData, SITE_URL)])

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <main>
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

        {/* AEO DIRECT-ANSWER ENTITY OVERVIEW */}
        <DirectAnswerSection
          badge="ABOUT WEXLOGIC"
          question={homeDirectAnswer.question}
          answer={homeDirectAnswer.answer}
          links={[
            { label: 'Explore All 9 Services', href: '/services' },
            { label: 'CGI & VFX Ads', href: '/services/cgi-vfx-ads' },
            { label: 'Web & App Dev', href: '/services/web-app-dev' },
            { label: 'SEO & Marketing', href: '/services/seo-marketing' },
            { label: 'View Case Studies', href: '/work' },
          ]}
        />

        {/* HOMEPAGE FAQ SECTION (Matched verbatim with FAQPage JSON-LD) */}
        <FAQSection
          faqs={homeFaqData}
          titleLead="Common Client"
          titleHighlight="Questions"
          subtitle="Clear answers on WexLogic services, transparent INR pricing, timelines, technology stack, and source code ownership."
          badge="AGENCY FAQ"
          defaultOpenIndex={0}
        />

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
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  )
}
