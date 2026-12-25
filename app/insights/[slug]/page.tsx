import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowRight, ListOrdered, Sparkles, Zap } from 'lucide-react'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { Breadcrumbs } from '@/components/wexlogic/Breadcrumbs'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { getInsightBySlug, getInsights } from '@/data/insights'
import {
  OG_IMAGE_URL,
  SITE_URL,
  absoluteUrl,
  articleNode,
  breadcrumbNode,
  metaDescription,
  pageGraphLd,
  seoTitle,
} from '@/lib/seo'

export function generateStaticParams() {
  return getInsights().map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = getInsightBySlug(slug)
  if (!article) {
    return { title: 'Insight Not Found', robots: { index: false, follow: true } }
  }
  const title = seoTitle(article.seoTitle, 49)
  const description = metaDescription(article.seoDescription, 155)
  const url = `${SITE_URL}/insights/${slug}`
  const ogImage = article.coverImage ? absoluteUrl(article.coverImage) : OG_IMAGE_URL

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: article.title,
      description,
      type: 'article',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category,
      images: [{ url: ogImage, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | WexLogic`,
      description,
      images: [ogImage],
    },
  }
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getInsightBySlug(slug)

  if (!article) {
    notFound()
  }

  const url = `${SITE_URL}/insights/${slug}`
  const wordCount = [
    article.quickAnswer,
    ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets || [])]),
  ]
    .join(' ')
    .split(/\s+/).length

  const structuredData = pageGraphLd([
    articleNode({
      url,
      headline: article.title,
      description: article.quickAnswer,
      section: article.category,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      image: article.coverImage,
      authorName: article.author.name,
      wordCount,
      aboutName: article.category,
    }),
    breadcrumbNode(
      [
        { name: 'Insights', path: '/insights' },
        { name: article.title, path: `/insights/${slug}` },
      ],
      url
    ),
  ])

  const otherArticles = getInsights().filter((a) => a.slug !== slug)

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <main>
        <article style={{ padding: '32px 16px 64px', backgroundColor: '#FFFFFF', borderBottom: '2px solid #1E293B' }}>
          <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '0 6px', boxSizing: 'border-box' }}>
            <Breadcrumbs
              items={[
                { name: 'Insights', href: '/insights' },
                { name: article.title },
              ]}
              badge={
                <>
                  <Sparkles size={13} className="text-white" />
                  {article.status === 'draft' ? `${article.category} · DRAFT` : article.category}
                </>
              }
            />

            <h1
              style={{
                fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                fontSize: 'clamp(34px, 5vw, 56px)',
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: '-1.5px',
                color: '#1E293B',
                marginBottom: '20px',
              }}
            >
              {article.title}
            </h1>

            {/* Author & Publish / Updated Metadata */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderTop: '2px solid #E2E8F0',
                borderBottom: '2px solid #E2E8F0',
                padding: '14px 0',
                marginBottom: '32px',
                fontSize: '13px',
                fontWeight: 600,
                color: '#475569',
              }}
            >
              <div>
                <strong style={{ color: '#1E293B' }}>{article.author.name}</strong> · {article.author.role}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <span>Published: {article.publishedAt}</span>
                <span>·</span>
                <span>Updated: {article.updatedAt}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Quick Answer / TL;DR Callout (40-60 word AEO extraction block) */}
            <section
              aria-label="Quick Answer TL;DR"
              className="sticker-card"
              style={{
                padding: '24px 28px',
                backgroundColor: '#FEFCE8',
                border: '2px solid #1E293B',
                borderRadius: '20px',
                boxShadow: '6px 6px 0px #1E293B',
                marginBottom: '32px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <Zap size={16} className="text-[#8B5CF6]" aria-hidden="true" />
                <span style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '12px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px', color: '#8B5CF6' }}>
                  Quick Answer / TL;DR
                </span>
              </div>
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#1E293B', fontWeight: 600, margin: 0 }}>
                {article.quickAnswer}
              </p>
            </section>

            {/* Auto-Generated Table of Contents */}
            <nav
              aria-label="Table of Contents"
              style={{
                padding: '20px 24px',
                backgroundColor: '#F8FAFC',
                border: '2px solid #1E293B',
                borderRadius: '18px',
                boxShadow: '4px 4px 0px #CBD5E1',
                marginBottom: '36px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                  fontSize: '14px',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  marginBottom: '10px',
                  color: '#1E293B',
                }}
              >
                <ListOrdered size={16} aria-hidden="true" />
                <span>In This Guide</span>
              </div>
              <ol style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {article.sections.map((sec) => (
                  <li key={sec.id} style={{ fontSize: '14px', fontWeight: 700 }}>
                    <a href={`#${sec.id}`} style={{ color: '#7C3AED', textDecoration: 'none' }} className="hover:underline">
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Cover Image */}
            <div
              style={{
                width: '100%',
                height: 'clamp(220px, 35vw, 420px)',
                position: 'relative',
                border: '3px solid #1E293B',
                borderRadius: '24px',
                boxShadow: '8px 8px 0px #1E293B',
                marginBottom: '40px',
                overflow: 'hidden',
              }}
            >
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1080px"
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* Structured Article Body */}
            <div
              className="sticker-card"
              style={{
                padding: '36px 32px',
                backgroundColor: '#FFFFFF',
                border: '2px solid #1E293B',
                borderRadius: '24px',
                boxShadow: '6px 6px 0px #1E293B',
                display: 'flex',
                flexDirection: 'column',
                gap: '32px',
              }}
            >
              {article.sections.map((sec) => (
                <section key={sec.id} id={sec.id}>
                  <h2
                    style={{
                      fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                      fontSize: '26px',
                      fontWeight: 900,
                      color: '#1E293B',
                      marginBottom: '14px',
                      lineHeight: 1.25,
                    }}
                  >
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx} style={{ fontSize: '16px', lineHeight: 1.75, color: '#475569', fontWeight: 500, marginBottom: '14px' }}>
                      {p}
                    </p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul style={{ paddingLeft: '22px', margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', color: '#334155', fontSize: '15px', lineHeight: 1.7 }}>
                      {sec.bullets.map((b) => (
                        <li key={b} style={{ listStyleType: 'disc' }}>{b}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Internal Linking */}
            <div
              style={{
                marginTop: '40px',
                padding: '26px',
                backgroundColor: '#FFFDF5',
                border: '2px solid #1E293B',
                borderRadius: '20px',
                boxShadow: '4px 4px 0px #1E293B',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <Link href={`/services/${article.pillarSlug}`} className="candy-btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                  <span>Explore {article.category}</span>
                  <ArrowRight size={13} strokeWidth={2.5} />
                </Link>
                {otherArticles.map((other) => (
                  <Link key={other.slug} href={`/insights/${other.slug}`} className="candy-btn-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                    <span>Next Guide</span>
                    <ArrowRight size={13} strokeWidth={2.5} />
                  </Link>
                ))}
              </div>
              <Link href="/contact" className="candy-btn-primary" style={{ padding: '11px 22px', fontSize: '13.5px' }}>
                <span>Get a Project Quote</span>
                <ArrowRight size={13} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
