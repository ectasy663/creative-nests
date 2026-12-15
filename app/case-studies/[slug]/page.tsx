import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowRight, BarChart3, CheckCircle2, Sparkles } from 'lucide-react'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { Breadcrumbs } from '@/components/wexlogic/Breadcrumbs'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { getCaseStudies, getCaseStudyBySlug } from '@/data/case-studies'
import {
  OG_IMAGE_URL,
  ORG_ID,
  SITE_URL,
  absoluteUrl,
  articleNode,
  breadcrumbNode,
  metaDescription,
  pageGraphLd,
  seoTitle,
} from '@/lib/seo'

export function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)
  if (!study) {
    return { title: 'Case Study Not Found', robots: { index: false, follow: true } }
  }
  const title = seoTitle(study.seoTitle, 49)
  const description = metaDescription(study.seoDescription, 155)
  const url = `${SITE_URL}/case-studies/${slug}`
  const ogImage = study.image ? absoluteUrl(study.image) : OG_IMAGE_URL

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: `${title} | WexLogic`,
      description,
      type: 'article',
      images: [{ url: ogImage, alt: study.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | WexLogic`,
      description,
      images: [ogImage],
    },
  }
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = getCaseStudyBySlug(slug)

  if (!study) {
    notFound()
  }

  const url = `${SITE_URL}/case-studies/${slug}`
  const structuredData = pageGraphLd([
    articleNode({
      url,
      headline: study.title,
      description: study.summary,
      section: study.vertical,
      datePublished: study.publishedAt,
      image: study.image,
      aboutName: study.vertical,
    }),
    {
      '@type': 'CreativeWork',
      '@id': `${url}#work`,
      name: study.title,
      description: study.summary,
      url,
      genre: study.vertical,
      image: absoluteUrl(study.image),
      about: { '@type': 'Thing', name: study.vertical },
      creator: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
    },
    breadcrumbNode(
      [
        { name: 'Case Studies', path: '/case-studies' },
        { name: study.title, path: `/case-studies/${slug}` },
      ],
      url
    ),
  ])

  const otherStudies = getCaseStudies().filter((c) => c.slug !== slug)

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <main>
        <article style={{ padding: '32px 16px 64px', backgroundColor: '#FFFFFF', borderBottom: '2px solid #1E293B' }}>
          <div style={{ maxWidth: '1320px', margin: '0 auto', padding: '0 6px', boxSizing: 'border-box' }}>
            <Breadcrumbs
              items={[
                { name: 'Case Studies', href: '/case-studies' },
                { name: study.title },
              ]}
              badge={
                <>
                  <Sparkles size={13} className="text-white" />
                  {study.vertical}
                </>
              }
              badgeClass="badge-pink"
            />

            <h1
              style={{
                fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                fontSize: 'clamp(36px, 5.5vw, 64px)',
                fontWeight: 900,
                lineHeight: 1.06,
                letterSpacing: '-1.5px',
                color: '#1E293B',
                marginBottom: '16px',
              }}
            >
              {study.title}
            </h1>

            <p style={{ fontSize: '16.5px', lineHeight: 1.7, color: '#475569', fontWeight: 500, maxWidth: '82ch', marginBottom: '28px' }}>
              {study.summary}
            </p>

            {/* Metadata strip */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '36px' }}>
              {[
                { label: 'Client', val: study.client },
                { label: 'Location', val: study.location },
                { label: 'Timeline', val: study.timeline },
                { label: 'Vertical', val: study.vertical },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    backgroundColor: '#FFFDF5',
                    border: '2px solid #1E293B',
                    borderRadius: '14px',
                    padding: '8px 14px',
                    boxShadow: '2px 2px 0px #1E293B',
                    fontSize: '13px',
                  }}
                >
                  <span style={{ fontWeight: 800, color: '#8B5CF6', marginRight: '6px' }}>{m.label}:</span>
                  <span style={{ fontWeight: 700, color: '#1E293B' }}>{m.val}</span>
                </div>
              ))}
            </div>

            {/* Key Outcomes Summary Box (LLM-citable top metrics) */}
            <section
              aria-label="Key Outcomes Summary"
              className="sticker-card"
              style={{
                padding: '32px',
                backgroundColor: '#ECFDF5',
                border: '3px solid #1E293B',
                borderRadius: '24px',
                boxShadow: '8px 8px 0px #1E293B',
                marginBottom: '44px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                <BarChart3 size={22} className="text-[#059669]" aria-hidden="true" />
                <h2 style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '26px', fontWeight: 900, margin: 0 }}>
                  Key Outcomes
                </h2>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                {study.keyOutcomes.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '2px solid #1E293B',
                      borderRadius: '16px',
                      padding: '18px',
                      boxShadow: '4px 4px 0px #1E293B',
                    }}
                  >
                    <div style={{ fontSize: '12px', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>
                      {item.label}
                    </div>
                    <div style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '24px', fontWeight: 900, color: '#8B5CF6', marginBottom: '6px' }}>
                      {item.value}
                    </div>
                    <div style={{ fontSize: '13px', lineHeight: 1.5, color: '#475569', fontWeight: 500 }}>
                      {item.context}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Cover Visual */}
            <div
              style={{
                width: '100%',
                height: 'clamp(260px, 42vw, 480px)',
                position: 'relative',
                border: '3px solid #1E293B',
                borderRadius: '24px',
                boxShadow: '8px 8px 0px #1E293B',
                marginBottom: '44px',
                overflow: 'hidden',
                backgroundColor: '#F8FAFC',
              }}
            >
              <Image
                src={study.image}
                alt={`${study.title} visual showcase`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1320px"
                style={{ objectFit: 'contain' }}
              />
            </div>

            {/* Problem -> Solution -> Measurable Result */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', marginBottom: '44px' }}>
              <div
                className="sticker-card"
                style={{ padding: '30px', backgroundColor: '#FFF1F2', border: '2px solid #1E293B', borderRadius: '20px', boxShadow: '5px 5px 0px #1E293B' }}
              >
                <h2 style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '22px', fontWeight: 900, marginBottom: '12px' }}>
                  1. The Problem
                </h2>
                <p style={{ fontSize: '15px', lineHeight: 1.75, color: '#334155', fontWeight: 500, margin: 0 }}>
                  {study.problem}
                </p>
              </div>

              <div
                className="sticker-card"
                style={{ padding: '30px', backgroundColor: '#F5F3FF', border: '2px solid #1E293B', borderRadius: '20px', boxShadow: '5px 5px 0px #1E293B' }}
              >
                <h2 style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '22px', fontWeight: 900, marginBottom: '12px' }}>
                  2. Our Solution
                </h2>
                <p style={{ fontSize: '15px', lineHeight: 1.75, color: '#334155', fontWeight: 500, margin: 0 }}>
                  {study.solution}
                </p>
              </div>
            </div>

            <div
              className="sticker-card"
              style={{ padding: '32px', backgroundColor: '#FEFCE8', border: '2px solid #1E293B', borderRadius: '22px', boxShadow: '6px 6px 0px #1E293B', marginBottom: '44px' }}
            >
              <h2 style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '24px', fontWeight: 900, marginBottom: '16px' }}>
                3. Measurable Results &amp; Deliverables
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {study.measurableResults.map((res) => (
                  <li key={res} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px', fontWeight: 600, color: '#1E293B' }}>
                    <CheckCircle2 size={18} className="text-[#059669] flex-shrink-0" aria-hidden="true" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid #1E293B',
                      borderRadius: '9999px',
                      padding: '4px 12px',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Internal Links */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <Link href={`/services/${study.pillarSlug}`} className="candy-btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                  <span>Explore {study.vertical} Services</span>
                  <ArrowRight size={13} strokeWidth={2.5} />
                </Link>
                <Link href={`/work/${study.relatedWorkSlug}`} className="candy-btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                  <span>View Visual Gallery</span>
                  <ArrowRight size={13} strokeWidth={2.5} />
                </Link>
                {otherStudies.map((other) => (
                  <Link key={other.slug} href={`/case-studies/${other.slug}`} className="candy-btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                    <span>Next: {other.vertical}</span>
                    <ArrowRight size={13} strokeWidth={2.5} />
                  </Link>
                ))}
              </div>
              <Link href="/contact" className="candy-btn-primary" style={{ padding: '12px 26px', fontSize: '14px' }}>
                <span>Start a Similar Project</span>
                <ArrowRight size={14} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
