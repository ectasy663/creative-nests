import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { Breadcrumbs } from '@/components/wexlogic/Breadcrumbs'
import { CTABanner } from '@/components/wexlogic/CTABanner'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { getInsights } from '@/data/insights'
import {
  OG_IMAGE_URL,
  SITE_URL,
  breadcrumbNode,
  collectionPageNode,
  pageGraphLd,
} from '@/lib/seo'

const TITLE = 'Insights: AEO Buyer Guides & Comparisons'
const DESCRIPTION =
  'WexLogic Insights Hub: buyer comparison guides and TL;DR playbooks covering custom Next.js CRMs, CGI & VFX ads, Meta ROAS, technical SEO, and event scale.'
const PAGE_URL = `${SITE_URL}/insights`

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

export default function InsightsPage() {
  const articles = getInsights()
  const structuredData = pageGraphLd([
    collectionPageNode(
      'WexLogic Insights',
      PAGE_URL,
      DESCRIPTION,
      articles.map((a) => ({ name: a.title, path: `/insights/${a.slug}` }))
    ),
    breadcrumbNode([{ name: 'Insights', path: '/insights' }], PAGE_URL),
  ])

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <main>
        <section style={{ padding: '32px 16px 64px', borderBottom: '2px solid #1E293B', backgroundColor: '#FFFDF5' }}>
          <div style={{ maxWidth: '1560px', margin: '0 auto', padding: '0 6px', boxSizing: 'border-box' }}>
            <Breadcrumbs
              items={[{ name: 'Insights' }]}
              badge={
                <>
                  <Sparkles size={13} className="text-white" />
                  AEO &amp; GEO INSIGHTS HUB
                </>
              }
            />

            <div style={{ maxWidth: '860px', marginBottom: '48px' }}>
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
                Buyer{' '}
                <span
                  style={{
                    backgroundColor: '#FBBF24',
                    color: '#1E293B',
                    padding: '2px 14px',
                    borderRadius: '14px',
                    border: '3px solid #1E293B',
                    boxShadow: '4px 4px 0px #1E293B',
                    display: 'inline-block',
                  }}
                >
                  Insights
                </span>
              </h1>
              <p style={{ fontSize: '16.5px', lineHeight: 1.7, color: '#475569', fontWeight: 500, margin: 0 }}>
                Structured comparison guides with TL;DR quick answers, cost breakdowns, and decision frameworks for
                software engineering, CGI ads, and event growth. Also browse our{' '}
                <Link href="/blog" style={{ color: '#8B5CF6', fontWeight: 800, textDecoration: 'underline' }}>
                  Production Blog
                </Link>
                .
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '28px' }}>
              {articles.map((article) => (
                <article
                  key={article.slug}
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
                  <div style={{ position: 'relative', width: '100%', height: '210px', borderBottom: '2px solid #1E293B' }}>
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', top: '14px', left: '14px', display: 'flex', gap: '8px' }}>
                      <span className="badge-pill badge-violet" style={{ fontSize: '10.5px', padding: '4px 10px' }}>
                        {article.category}
                      </span>
                      {article.status === 'draft' && (
                        <span className="badge-pill badge-yellow" style={{ fontSize: '10.5px', padding: '4px 10px' }}>
                          DRAFT TEMPLATE
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', flex: 1, gap: '14px' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B' }}>
                      Updated {article.updatedAt} · {article.readTime}
                    </div>

                    <h2
                      style={{
                        fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                        fontSize: '23px',
                        fontWeight: 900,
                        lineHeight: 1.25,
                        color: '#1E293B',
                        margin: 0,
                      }}
                    >
                      <Link href={`/insights/${article.slug}`} style={{ color: 'inherit', textDecoration: 'none' }} className="hover:underline">
                        {article.title}
                      </Link>
                    </h2>

                    <div
                      style={{
                        backgroundColor: '#FEFCE8',
                        border: '2px solid #1E293B',
                        borderRadius: '14px',
                        padding: '12px 14px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 900, color: '#854D0E', textTransform: 'uppercase', marginBottom: '4px' }}>
                        <BookOpen size={13} aria-hidden="true" />
                        <span>TL;DR Quick Answer</span>
                      </div>
                      <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: '#334155', fontWeight: 500, margin: 0 }}>
                        {article.quickAnswer}
                      </p>
                    </div>

                    <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '2px solid #F1F5F9' }}>
                      <Link
                        href={`/services/${article.pillarSlug}`}
                        style={{ fontSize: '12.5px', fontWeight: 700, color: '#8B5CF6', textDecoration: 'none' }}
                        className="hover:underline"
                      >
                        Related Vertical →
                      </Link>
                      <Link
                        href={`/insights/${article.slug}`}
                        className="candy-btn-secondary"
                        style={{ padding: '7px 16px', fontSize: '12.5px' }}
                      >
                        <span>Read Guide</span>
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
          secondaryLabel="View Case Studies"
          secondaryHref="/case-studies"
        />
      </main>

      <Footer />
    </div>
  )
}
