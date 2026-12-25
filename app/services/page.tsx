import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { Breadcrumbs } from '@/components/wexlogic/Breadcrumbs'
import { ServicesSection } from '@/components/wexlogic/ServicesSection'
import { ProcessSection } from '@/components/wexlogic/ProcessSection'
import { DirectAnswerSection } from '@/components/wexlogic/DirectAnswerSection'
import { FAQSection } from '@/components/wexlogic/FAQSection'
import { CTABanner } from '@/components/wexlogic/CTABanner'
import { getServices } from '@/lib/db'
import { getPillars } from '@/data/pillars'
import { servicesDirectAnswer, servicesOverviewFaqData } from '@/lib/faq'
import {
  OG_IMAGE_URL,
  SITE_URL,
  breadcrumbNode,
  collectionPageNode,
  faqPageNode,
  pageGraphLd,
} from '@/lib/seo'

const TITLE = 'Social Media, CGI Ads, SEO & Web Services'
const DESCRIPTION =
  'Explore WexLogic core verticals (IT Solutions, Digital Marketing, Event Management) and 9 specialized services across Next.js apps, CRMs, CGI ads, reels & SEO.'
const PAGE_URL = `${SITE_URL}/services`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: `${TITLE} | WexLogic`,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: 'website',
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `${TITLE} | WexLogic` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TITLE} | WexLogic`,
    description: DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
}

export default function ServicesPage() {
  const services = getServices()
  const pillars = getPillars()
  const listItems = [
    ...pillars.map((p) => ({ name: p.title, path: `/services/${p.slug}` })),
    ...services.map((s) => ({ name: s.title, path: `/services/${s.slug}` })),
  ]
  const structuredData = pageGraphLd([
    collectionPageNode('WexLogic Services', PAGE_URL, DESCRIPTION, listItems),
    breadcrumbNode([{ name: 'Services', path: '/services' }], PAGE_URL),
    faqPageNode(servicesOverviewFaqData, PAGE_URL),
  ])

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <main>
        <div
          style={{
            maxWidth: '1560px',
            margin: '0 auto',
            padding: '24px 22px 0',
            boxSizing: 'border-box',
          }}
        >
          <Breadcrumbs items={[{ name: 'Services' }]} />
        </div>

        <ServicesSection services={services} isFirstSection={true} />

        {/* Core Vertical Pillar Hubs */}
        <section
          aria-label="Core service verticals"
          style={{
            backgroundColor: '#FFFFFF',
            padding: '48px 16px',
            borderBottom: '2px solid #1E293B',
          }}
        >
          <div style={{ maxWidth: '1560px', margin: '0 auto', padding: '0 6px', boxSizing: 'border-box' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <span className="badge-pill badge-violet" style={{ marginBottom: '12px' }}>
                <Sparkles size={13} className="text-white" />
                CORE VERTICALS
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                  fontSize: 'clamp(28px, 4vw, 42px)',
                  fontWeight: 900,
                  color: '#1E293B',
                  margin: 0,
                  letterSpacing: '-0.5px',
                }}
              >
                Explore by Business Vertical
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
              {pillars.map((pillar) => (
                <article
                  key={pillar.slug}
                  className="sticker-card"
                  style={{
                    padding: '28px',
                    backgroundColor: '#FFFDF5',
                    border: '2px solid #1E293B',
                    borderRadius: '20px',
                    boxShadow: '5px 5px 0px #1E293B',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                >
                  <div>
                    <span className="badge-pill badge-yellow" style={{ fontSize: '10.5px', padding: '3px 10px', marginBottom: '12px' }}>
                      {pillar.num} · PILLAR HUB
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                        fontSize: '22px',
                        fontWeight: 900,
                        color: '#1E293B',
                        marginBottom: '10px',
                      }}
                    >
                      {pillar.title}
                    </h3>
                    <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: '#475569', fontWeight: 500, margin: 0 }}>
                      {pillar.desc}
                    </p>
                  </div>
                  <Link
                    href={`/services/${pillar.slug}`}
                    className="candy-btn-primary"
                    style={{ alignSelf: 'flex-start', padding: '9px 18px', fontSize: '13px' }}
                  >
                    <span>Explore {pillar.title.split('&')[0].trim()}</span>
                    <ArrowRight size={13} strokeWidth={2.5} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <DirectAnswerSection
          badge="WHY WEXLOGIC"
          question={servicesDirectAnswer.question}
          answer={servicesDirectAnswer.answer}
          links={[
            { label: 'View Case Studies', href: '/case-studies' },
            { label: 'Read Insights', href: '/insights' },
            { label: 'Request Quote', href: '/contact' },
          ]}
        />

        <ProcessSection />

        <FAQSection
          faqs={servicesOverviewFaqData}
          titleLead="Services"
          titleHighlight="FAQ"
          badge="SERVICE ANSWERS"
          defaultOpenIndex={0}
        />

        <CTABanner
          primaryLabel="Book Free Call"
          primaryHref="/contact"
          secondaryLabel="View Portfolio"
          secondaryHref="/work"
        />
      </main>

      <Footer />
    </div>
  )
}
