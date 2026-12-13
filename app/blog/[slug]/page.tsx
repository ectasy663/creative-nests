import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getBlogPostBySlug } from '@/lib/db'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) return { title: 'Post Not Found — WexLogic' }
  return {
    title: `${post.title} — WexLogic`,
    description: post.excerpt.slice(0, 155) + '...',
    alternates: {
      canonical: `https://wexlogic.com/blog/${slug}`,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const renderContent = (content: string) => {
    return content.split('\n\n').map((paragraph, index) => {
      if (paragraph.startsWith('### ')) {
        return (
          <h3
            key={index}
            style={{
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: '24px',
              fontWeight: 600,
              color: '#0A0A0A',
              marginTop: '36px',
              marginBottom: '14px',
              lineHeight: 1.25,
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
              fontFamily: "'Space Grotesk', system-ui, sans-serif",
              fontSize: '28px',
              fontWeight: 700,
              color: '#0A0A0A',
              marginTop: '44px',
              marginBottom: '16px',
              lineHeight: 1.2,
              textTransform: 'none',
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
              color: '#52525B',
              fontSize: '16.5px',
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
              color: '#52525B',
              fontSize: '16.5px',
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
            fontSize: '17px',
            lineHeight: 1.75,
            color: '#52525B',
            marginBottom: '24px',
            fontWeight: 400,
          }}
        >
          {paragraph}
        </p>
      )
    })
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1A1A1A', backgroundColor: '#F6F4EF' }}>
      <Header />

      <article style={{ padding: '56px 24px 96px', backgroundColor: '#F6F4EF' }}>
        <div style={{ maxWidth: '920px', margin: '0 auto', boxSizing: 'border-box' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap' }}>
            <Link href="/blog" className="candy-btn-secondary" style={{ padding: '8px 18px', fontSize: '12px' }}>
              ← ALL ARTICLES
            </Link>
            <span className="badge-pill">{post.category}</span>
          </div>

          {/* Title */}
          <h1
            style={{
              fontFamily: "'IBM Plex Serif', Georgia, serif",
              fontSize: 'clamp(34px, 5vw, 56px)',
              lineHeight: 1.08,
              marginBottom: '28px',
              color: '#1A1A1A',
              fontWeight: 400,
              letterSpacing: '-0.025em',
            }}
          >
            {post.title}
          </h1>

          {/* Author & Metadata Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '20px',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid #E5E0D8',
              borderBottom: '1px solid #E5E0D8',
              padding: '18px 0',
              marginBottom: '40px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  position: 'relative',
                  width: '44px',
                  height: '44px',
                  borderRadius: '999px',
                  overflow: 'hidden',
                  border: '1px solid #E5E0D8',
                }}
              >
                <Image src={post.author.avatar} alt={post.author.name} fill style={{ objectFit: 'cover' }} />
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#1A1A1A' }}>
                  {post.author.name}
                </div>
                <div style={{ fontSize: '12px', color: '#57534E' }}>{post.author.role}</div>
              </div>
            </div>
            <div className="mono-label" style={{ fontSize: '11px', color: '#78716C', fontWeight: 500 }}>
              <span>Published on {post.date}</span>
              <span style={{ margin: '0 8px' }}>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Cover Image */}
          <div
            style={{
              width: '100%',
              height: 'clamp(240px, 38vw, 460px)',
              position: 'relative',
              border: '1px solid #E5E0D8',
              borderRadius: '20px',
              marginBottom: '48px',
              overflow: 'hidden',
              backgroundColor: '#FFFFFF',
            }}
          >
            <Image src={post.coverImage} alt={post.title} fill style={{ objectFit: 'cover' }} priority />
          </div>

          {/* Article Text Content */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E0D8',
              borderRadius: '20px',
              padding: 'clamp(28px, 4vw, 48px)',
            }}
          >
            <div style={{ maxWidth: '65ch', margin: '0 auto' }}>
              {renderContent(post.content)}
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}
