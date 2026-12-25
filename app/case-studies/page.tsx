import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, BarChart3, Sparkles } from 'lucide-react'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { Breadcrumbs } from '@/components/wexlogic/Breadcrumbs'
import { CTABanner } from '@/components/wexlogic/CTABanner'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { getCaseStudies } from '@/data/case-studies'
import {
  OG_IMAGE_URL,
  SITE_URL,
  breadcrumbNode,
  collectionPageNode,
  pageGraphLd,
} from '@/lib/seo'

const TITLE = 'Case Studies: IT, Marketing & Event Outcomes'
const DESCRIPTION =
  'Explore WexLogic Problem-Solution-Result case studies across custom Next.js CRM/ERP software, CGI & Meta Ads SEO growth, and 15,000+ attendee event production.'
const PAGE_URL = `${SITE_URL}/case-studies`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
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

export default function CaseStudiesPage() {
  const studies = getCaseStudies()
  const structuredData = pageGraphLd([
    collectionPageNode(
      'WexLogic Case Studies',
      PAGE_URL,
      DESCRIPTION,
      studies.map((s) => ({ name: s.title, path: `/case-studies/${s.slug}` }))
    ),
    breadcrumbNode([{ name: 'Case Studies', path: '/case-studies' }], PAGE_URL),
  ])

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <main>
        <section style={{ padding: '32px 16px 64px', borderBottom: '2px solid #1E293B', backgroundColor: '#FFFDF5' }}>
          <div style={{ maxWidth: '1560px', margin: '0 auto', padding: '0 6px', boxSizing: 'border-box' }}>
            <Breadcrumbs
              items={[{ name: 'Case Studies' }]}
              badge={
                <>
                  <Sparkles size={13} className="text-white" />
                  MEASURABLE PROOF
                </>
              }
            />

            <div style={{ maxWidth: '820px', marginBottom: '48px' }}>
              <h1
                style={{
                  fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                  fontSize: 'clamp(38px, 5.5vw, 64px)',
                  fontWeight: 900,
                  color: '#1E293B',
                  lineHeight: 1.05,
                  letterSpacing: '-1.5px',
                  marginBottom: '16px',
                }}
              >
                Client{' '}
                <span
                  style={{
                    backgroundColor: '#34D399',
                    color: '#1E293B',
                    padding: '2px 14px',
                    borderRadius: '14px',
                    border: '3px solid #1E293B',
                    boxShadow: '4px 4px 0px #1E293B',
                    display: 'inline-block',
                  }}
                >
                  Case Studies
                </span>
              </h1>
              <p style={{ fontSize: '16.5px', lineHeight: 1.7, color: '#475569', fontWeight: 500, margin: 0 }}>
                Structured Problem → Solution → Measurable Result breakdowns across WexLogic&apos;s three core verticals:
                IT Solutions, Digital Marketing, and Event Management. Looking for our full visual gallery? Visit{' '}
                <Link href="/work" style={{ color: '#8B5CF6', fontWeight: 800, textDecoration: 'underline' }}>
                  Selected Work
                </Link>
                .
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
              {studies.map((study) => (
                <article
                  key={study.slug}
                  className="sticker-card"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #1E293B',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    boxShadow: '6px 6px 0px #1E293B',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ position: 'relative', width: '100%', height: '220px', borderBottom: '2px solid #1E293B', backgroundColor: '#F8FAFC' }}>
                    <Image
                      src={study.image}
                      alt={`${study.title} — ${study.vertical}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      style={{ objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', top: '14px', left: '14px' }}>
                      <span className="badge-pill badge-yellow" style={{ fontSize: '10.5px', padding: '4px 10px' }}>
                        {study.vertical}
                      </span>
                    </div>
                  </div>

                  <div style={{ padding: '26px', display: 'flex', flexDirection: 'column', flex: 1, gap: '16px' }}>
                    <h2
                      style={{
                        fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                        fontSize: '23px',
                        fontWeight: 900,
                        color: '#1E293B',
                        lineHeight: 1.25,
                        margin: 0,
                      }}
                    >
                      <Link href={`/case-studies/${study.slug}`} style={{ color: 'inherit', textDecoration: 'none' }} className="hover:underline">
                        {study.title}
                      </Link>
                    </h2>

                    <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: '#475569', fontWeight: 500, margin: 0 }}>
                      {study.summary}
                    </p>

                    <div
                      style={{
                        backgroundColor: '#ECFDF5',
                        border: '2px solid #1E293B',
                        borderRadius: '14px',
                        padding: '12px 14px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '11px',
                          fontWeight: 900,
                          textTransform: 'uppercase',
                          letterSpacing: '0.8px',
                          color: '#065F46',
                          marginBottom: '6px',
                          fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                        }}
                      >
                        <BarChart3 size={14} aria-hidden="true" />
                        <span>Key Outcome Highlight</span>
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: 800, color: '#1E293B' }}>
                        {study.keyOutcomes[0].label}: {study.keyOutcomes[0].value}
                      </div>
                    </div>

                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '2px solid #F1F5F9' }}>
                      <Link
                        href={`/services/${study.pillarSlug}`}
                        style={{ fontSize: '12.5px', fontWeight: 700, color: '#8B5CF6', textDecoration: 'none' }}
                        className="hover:underline"
                      >
                        {study.vertical} Service →
                      </Link>
                      <Link
                        href={`/case-studies/${study.slug}`}
                        className="candy-btn-secondary"
                        style={{ padding: '7px 16px', fontSize: '12.5px' }}
                      >
                        <span>Read Case Study</span>
                        <ArrowRight size={13} strokeWidth={2.5} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CTABanner
          primaryLabel="Book Free Call"
          primaryHref="/contact"
          secondaryLabel="Explore Services"
          secondaryHref="/services"
        />
      </main>

      <Footer />
    </div>
  )
}
