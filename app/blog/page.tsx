import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { CTABanner } from '@/components/wexlogic/CTABanner'
import { getBlogPosts } from '@/lib/db'
import { ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Insights & Technical Blog — WexLogic',
  description: 'Read the latest guides and engineering insights on CGI animation, Next.js setups, paid advertising, and bespoke database architectures from WexLogic.',
  alternates: {
    canonical: 'https://wexlogic.com/blog',
  },
}

export default function BlogListingPage() {
  const posts = getBlogPosts()
  const featuredPost = posts[0]
  const remainingPosts = posts.slice(1)

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1A1A1A', backgroundColor: '#F6F4EF' }}>
      <Header />

      {/* Editorial Hero Header */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#F6F4EF',
          padding: '48px 16px 48px',
          borderBottom: '1px solid #E5E0D8',
          boxSizing: 'border-box',
        }}
      >
        <div className="container-tech" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '20px', maxWidth: '820px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span className="badge-pill">INSIGHTS & GUIDES</span>
              <span className="mono-label" style={{ fontSize: '11px', color: '#78716C', fontWeight: 500 }}>
                {posts.length} ARTICLES · UPDATED WEEKLY
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'IBM Plex Serif', Georgia, serif",
                fontSize: 'clamp(42px, 6.5vw, 76px)',
                fontWeight: 400,
                lineHeight: 1.04,
                color: '#1A1A1A',
                letterSpacing: '-0.025em',
                margin: 0,
              }}
            >
              WexLogic <span style={{ color: '#E85D3F' }}>Blog</span>
            </h1>

            <p
              style={{
                fontSize: '17px',
                color: '#57534E',
                maxWidth: '62ch',
                lineHeight: 1.68,
                margin: 0,
              }}
            >
              Our team shares actionable guides, production blueprints, and growth case histories
              across CGI ads, Next.js architecture, and high-conversion funnels.
            </p>

            {/* Clean Monospace Topic Chips */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '4px' }}>
              {['CGI & VFX', 'Next.js 16', 'Meta Ads', 'Growth SEO', 'Brand Systems'].map((tag) => (
                <span
                  key={tag}
                  className="mono-label"
                  style={{
                    fontSize: '11px',
                    fontWeight: 500,
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E0D8',
                    color: '#57534E',
                    padding: '6px 14px',
                    borderRadius: '999px',
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Lead Story + Editorial Grid */}
      <section
        className="section-shell"
        style={{
          backgroundColor: '#F6F4EF',
          borderBottom: '1px solid #E5E0D8',
        }}
      >
        <div className="container-tech">
          {/* Featured Lead Story */}
          {featuredPost && (
            <article
              className="sticker-card group"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                overflow: 'hidden',
                marginBottom: '48px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              }}
            >
              <Link
                href={`/blog/${featuredPost.slug}`}
                style={{
                  position: 'relative',
                  minHeight: 'clamp(220px, 32vw, 360px)',
                  display: 'block',
                  overflow: 'hidden',
                  backgroundColor: '#F7F7F8',
                }}
              >
                <Image
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  style={{ objectFit: 'cover', transition: 'transform 0.35s ease-out' }}
                  className="group-hover:scale-[1.03]"
                />
              </Link>

              <div
                style={{
                  padding: 'clamp(28px, 4vw, 48px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '24px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
                    <span className="badge-pill">FEATURED · {featuredPost.category}</span>
                    <span className="mono-label" style={{ fontSize: '11px', color: '#A1A1AA', fontWeight: 600 }}>
                      {featuredPost.date} · {featuredPost.readTime}
                    </span>
                  </div>

                  <h2
                    style={{
                      fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                      fontSize: 'clamp(26px, 3vw, 34px)',
                      fontWeight: 600,
                      color: '#1A1A1A',
                      lineHeight: 1.18,
                      letterSpacing: '-0.02em',
                      marginBottom: '16px',
                    }}
                  >
                    <Link href={`/blog/${featuredPost.slug}`} style={{ color: 'inherit', textDecoration: 'none' }} className="hover:text-[#E85D3F] transition-colors">
                      {featuredPost.title}
                    </Link>
                  </h2>

                  <p style={{ fontSize: '16px', lineHeight: 1.68, color: '#57534E', margin: 0, maxWidth: '58ch' }}>
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: '1px solid #E5E0D8',
                    paddingTop: '20px',
                    gap: '16px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        position: 'relative',
                        width: '40px',
                        height: '40px',
                        borderRadius: '999px',
                        overflow: 'hidden',
                        border: '1px solid #E4E4E7',
                      }}
                    >
                      <Image src={featuredPost.author.avatar} alt={featuredPost.author.name} fill style={{ objectFit: 'cover' }} />
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: '#0A0A0A' }}>{featuredPost.author.name}</div>
                      <div style={{ fontSize: '12px', color: '#52525B' }}>{featuredPost.author.role}</div>
                    </div>
                  </div>

                  <Link href={`/blog/${featuredPost.slug}`} className="candy-btn-primary" style={{ padding: '11px 22px', fontSize: '13.5px' }}>
                    <span>Read Article</span>
                    <ArrowRight size={14} strokeWidth={2.2} />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Remaining Articles Grid */}
          {remainingPosts.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '24px' }}>
              {remainingPosts.map((post) => (
                <article
                  key={post.slug}
                  className="sticker-card group"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '20px',
                    overflow: 'hidden',
                  }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16 / 10',
                      display: 'block',
                      overflow: 'hidden',
                      backgroundColor: '#F7F7F8',
                      borderBottom: '1px solid #E4E4E7',
                    }}
                  >
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      style={{ objectFit: 'cover', transition: 'transform 0.3s ease-out' }}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="group-hover:scale-[1.03]"
                    />
                    <div style={{ position: 'absolute', top: '14px', left: '14px' }}>
                      <span
                        className="mono-label"
                        style={{
                          fontSize: '10px',
                          fontWeight: 600,
                          backgroundColor: '#FFFFFF',
                          color: '#0A0A0A',
                          border: '1px solid #E4E4E7',
                          padding: '5px 10px',
                          borderRadius: '999px',
                        }}
                      >
                        {post.category}
                      </span>
                    </div>
                  </Link>

                  <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div className="mono-label" style={{ display: 'flex', gap: '8px', fontSize: '11px', color: '#A1A1AA', marginBottom: '12px', fontWeight: 600 }}>
                      <span>{post.date}</span>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3
                      style={{
                        fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                        fontSize: '21px',
                        fontWeight: 600,
                        color: '#1A1A1A',
                        lineHeight: 1.25,
                        marginBottom: '12px',
                      }}
                    >
                      <Link href={`/blog/${post.slug}`} style={{ color: 'inherit', textDecoration: 'none' }} className="hover:text-[#E85D3F] transition-colors">
                        {post.title}
                      </Link>
                    </h3>

                    <p style={{ fontSize: '15px', lineHeight: 1.68, color: '#57534E', marginBottom: '24px', flexGrow: 1 }}>
                      {post.excerpt}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderTop: '1px solid #E5E0D8',
                        paddingTop: '16px',
                        marginTop: 'auto',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div
                          style={{
                            position: 'relative',
                            width: '34px',
                            height: '34px',
                            borderRadius: '999px',
                            overflow: 'hidden',
                            border: '1px solid #E5E0D8',
                          }}
                        >
                          <Image src={post.author.avatar} alt={post.author.name} fill style={{ objectFit: 'cover' }} />
                        </div>
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 600, color: '#1A1A1A' }}>{post.author.name}</div>
                          <div style={{ fontSize: '11px', color: '#57534E' }}>{post.author.role}</div>
                        </div>
                      </div>

                      <Link
                        href={`/blog/${post.slug}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '13px',
                          fontWeight: 500,
                          color: '#1A1A1A',
                          textDecoration: 'underline',
                          textUnderlineOffset: '4px',
                          textDecorationColor: '#E85D3F',
                        }}
                        className="hover:text-[#E85D3F]"
                      >
                        <span>Read</span>
                        <ArrowRight size={13} strokeWidth={2.2} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTABanner
        primaryLabel="Book Free Call"
        primaryHref="/contact"
        secondaryLabel="View Work"
        secondaryHref="/work"
      />

      <Footer />
    </div>
  )
}
