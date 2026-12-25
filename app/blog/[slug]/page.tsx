import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { Breadcrumbs } from '@/components/wexlogic/Breadcrumbs'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { getBlogPostBySlug, getBlogPosts, getServices } from '@/lib/db'
import {
  OG_IMAGE_URL,
  SITE_URL,
  absoluteUrl,
  blogPostingNode,
  breadcrumbNode,
  isoDate,
  metaDescription,
  pageGraphLd,
  seoTitle,
} from '@/lib/seo'

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) {
    return {
      title: 'Post Not Found',
      robots: { index: false, follow: true },
    }
  }
  const description = metaDescription(post.excerpt, 155)
  const url = `${SITE_URL}/blog/${slug}`
  const title = seoTitle(post.title, 49)
  const ogImage = post.coverImage ? absoluteUrl(post.coverImage) : OG_IMAGE_URL

  return {
    title,
    description,
    keywords: [post.category, 'WexLogic blog', 'social media marketing', 'web development'],
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description,
      publishedTime: isoDate(post.date),
      section: post.category,
      authors: [post.author.name],
      images: [{ url: ogImage, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | WexLogic`,
      description,
      images: [ogImage],
    },
  }
}

const BLOG_CATEGORY_TO_SERVICE: Record<string, string> = {
  'Event Marketing': 'event-planning-management',
  'Video & Reels': 'video-editing',
  'Branding & Design': 'branding-logo',
  'AI & Automation': 'crm-systems',
  'Web & Dev': 'web-app-dev',
  'Meta Ads': 'paid-ads-meta',
  'SEO & Marketing': 'seo-marketing',
  'CGI & Production': 'cgi-vfx-ads',
  'CRM & ERP': 'crm-systems',
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const postUrl = `${SITE_URL}/blog/${slug}`
  const structuredData = pageGraphLd([
    blogPostingNode(post, postUrl),
    breadcrumbNode(
      [
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${slug}` },
      ],
      postUrl
    ),
  ])

  const relatedServiceSlug = BLOG_CATEGORY_TO_SERVICE[post.category] || 'seo-marketing'
  const relatedService = getServices().find((s) => s.slug === relatedServiceSlug)
  const nextPosts = getBlogPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, 2)

  const renderContent = (content: string) => {
    return content.split('\n\n').map((paragraph, index) => {
      if (paragraph.startsWith('### ')) {
        return (
          <h3
            key={index}
            style={{
              fontFamily: 'var(--font-outfit), system-ui, sans-serif',
              fontSize: '22px',
              fontWeight: 800,
              color: '#1E293B',
              marginTop: '32px',
              marginBottom: '16px',
            }}
          >
            {paragraph.replace('### ', '')}
          </h3>
        )
      }
      if (paragraph.startsWith('## ')) {
        return (
          <h2
            key={index}
            style={{
              fontFamily: 'var(--font-outfit), system-ui, sans-serif',
              fontSize: '26px',
              fontWeight: 800,
              color: '#1E293B',
              marginTop: '40px',
              marginBottom: '20px',
            }}
          >
            {paragraph.replace('## ', '')}
          </h2>
        )
      }
      if (paragraph.startsWith('- ')) {
        const items = paragraph.split('\n').map((item) => item.replace('- ', ''))
        return (
          <ul
            key={index}
            style={{
              paddingLeft: '24px',
              marginBottom: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              color: '#475569',
              fontSize: '15px',
              lineHeight: 1.7,
            }}
          >
            {items.map((it, idx) => (
              <li key={idx} style={{ listStyleType: 'disc' }}>
                {it}
              </li>
            ))}
          </ul>
        )
      }

      if (/^\d+\.\s/.test(paragraph)) {
        const items = paragraph.split('\n').map((item) => item.replace(/^\d+\.\s/, ''))
        return (
          <ol
            key={index}
            style={{
              paddingLeft: '24px',
              marginBottom: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              color: '#475569',
              fontSize: '15px',
              lineHeight: 1.7,
            }}
          >
            {items.map((it, idx) => (
              <li key={idx}>{it}</li>
            ))}
          </ol>
        )
      }

      return (
        <p
          key={index}
          style={{
            fontSize: '16px',
            lineHeight: 1.8,
            color: '#475569',
            marginBottom: '24px',
            fontWeight: 500,
          }}
        >
          {paragraph}
        </p>
      )
    })
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <main>
        <article style={{ padding: '32px 16px 56px', backgroundColor: '#FFFFFF', borderBottom: '2px solid #1E293B' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 6px', boxSizing: 'border-box' }}>
            <Breadcrumbs
              items={[
                { name: 'Blog', href: '/blog' },
                { name: post.title },
              ]}
              badge={
                <>
                  <Sparkles size={13} className="text-white" />
                  {post.category}
                </>
              }
            />

            {/* Title and stats */}
            <h1
              style={{
                fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                fontSize: 'clamp(38px, 6vw, 64px)',
                lineHeight: 1.05,
                marginBottom: '24px',
                color: '#1E293B',
                fontWeight: 900,
                letterSpacing: '-1.5px',
              }}
            >
              {post.title}
            </h1>

            {/* Author Details Card */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '20px',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: '2px solid #E2E8F0',
                borderBottom: '2px solid #E2E8F0',
                padding: '16px 0',
                marginBottom: '40px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    position: 'relative',
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '2px solid #1E293B',
                  }}
                >
                  <Image src={post.author.avatar} alt={post.author.name} fill sizes="42px" style={{ objectFit: 'cover' }} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 800, color: '#1E293B', fontFamily: 'var(--font-outfit), system-ui, sans-serif' }}>
                    {post.author.name}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600 }}>{post.author.role}</div>
                </div>
              </div>
              <div style={{ fontSize: '12px', color: '#64748B', fontWeight: 600 }}>
                <span>Published on {post.date}</span>
                <span style={{ margin: '0 8px' }}>•</span>
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Cover Image */}
            <div
              style={{
                width: '100%',
                height: 'clamp(220px, 35vw, 440px)',
                position: 'relative',
                border: '3px solid #1E293B',
                borderRadius: '24px',
                boxShadow: '8px 8px 0px 0px #1E293B',
                marginBottom: '48px',
                overflow: 'hidden',
              }}
            >
              <Image
                src={post.coverImage}
                alt={`${post.title} — ${post.category}`}
                fill
                sizes="(max-width: 768px) 100vw, 1000px"
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>

            {/* Article Text Content */}
            <div
              className="sticker-card"
              style={{
                padding: '40px 36px',
                backgroundColor: '#FFFFFF',
                border: '2px solid #1E293B',
                borderRadius: '24px',
                boxShadow: '6px 6px 0px #1E293B',
              }}
            >
              {renderContent(post.content)}
            </div>

            {/* Internal Linking: Related Service & Next Guides */}
            <div
              style={{
                marginTop: '40px',
                padding: '28px',
                backgroundColor: '#FFFDF5',
                border: '2px solid #1E293B',
                borderRadius: '20px',
                boxShadow: '4px 4px 0px #1E293B',
              }}
            >
              <h2 style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '20px', fontWeight: 900, marginBottom: '14px' }}>
                Related Service &amp; Further Reading
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {relatedService && (
                  <Link
                    href={`/services/${relatedService.slug}`}
                    className="candy-btn-primary"
                    style={{ padding: '8px 16px', fontSize: '12.5px' }}
                  >
                    <span>Explore {relatedService.title}</span>
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </Link>
                )}
                {nextPosts.map((next) => (
                  <Link
                    key={next.slug}
                    href={`/blog/${next.slug}`}
                    className="candy-btn-secondary"
                    style={{ padding: '8px 14px', fontSize: '12.5px' }}
                  >
                    <span>{next.title}</span>
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
