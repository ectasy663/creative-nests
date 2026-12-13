'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { TypewriterText } from './TypewriterText'
import { ScrollReveal } from './ScrollReveal'

const socialAvatars = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
]

const pillarItems = [
  { num: '01', title: 'CGI & VFX Ads', tag: 'CGI' },
  { num: '02', title: 'Web & App Dev', tag: 'CODE' },
  { num: '03', title: 'Branding & Identity', tag: 'DESIGN' },
  { num: '04', title: 'SEO & Marketing', tag: 'GROWTH' },
  { num: '05', title: 'Paid Ads & Meta', tag: 'PAID' },
  { num: '06', title: 'Video Editing', tag: 'EDIT' },
  { num: '07', title: 'CRM Systems', tag: 'CRM' },
  { num: '08', title: 'ERP Solutions', tag: 'ERP' },
  { num: '09', title: 'Event Planning & Mgmt', tag: 'EVENTS' },
]

const statsData = [
  { target: 30, suffix: '+', label: 'Projects Completed', caption: 'Delivered across global brands' },
  { target: 20, suffix: '+', label: 'Happy Clients', caption: 'Long-term studio partners' },
  { target: 10, suffix: 'X', label: 'Revenue Growth', caption: 'Verified campaign lift' },
  { target: 100, suffix: '%', label: 'Satisfaction Rate', caption: 'Milestone-backed delivery' },
]

function CountUpStat({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(target)
  const ref = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setCount(target)
      return
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const duration = 900
          const start = performance.now()
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * target))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <div
      ref={ref}
      style={{
        fontFamily: "'IBM Plex Serif', Georgia, serif",
        fontSize: 'clamp(42px, 4.8vw, 60px)',
        fontWeight: 400,
        color: '#FFFFFF',
        lineHeight: 1,
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: '-0.025em',
      }}
    >
      {count}
      <span style={{ color: '#E85D3F' }}>{suffix}</span>
    </div>
  )
}

export function HeroSection() {
  return (
    <>
      <section
        id="home"
        className="hero-section-shell"
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#F6F4EF',
          boxSizing: 'border-box',
        }}
      >
        <div
          className="container-tech hero-split-grid"
          style={{
            position: 'relative',
            zIndex: 2,
          }}
        >
          {/* Left Column (7 cols): Editorial Headline, Subcopy, Pill CTAs & Trust Indicators */}
          <div className="hero-split-left">
            {/* Eyebrow Pill */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
              <span className="badge-pill">
                Next-Gen Creative Studio
              </span>
              <span className="mono-label" style={{ fontSize: '11px', fontWeight: 500, color: '#78716C' }}>
                Est. 2026
              </span>
            </div>

            {/* IBM Plex Serif Regular Weight Two-Tone Display Headline */}
            <h1
              style={{
                fontFamily: "'IBM Plex Serif', Georgia, serif",
                fontSize: 'clamp(42px, 5.8vw, 76px)',
                fontWeight: 400,
                color: '#1A1A1A',
                lineHeight: 1.04,
                letterSpacing: '-0.025em',
                marginBottom: '22px',
              }}
            >
              Where Brands Become{' '}
              <span style={{ color: '#E85D3F' }}>Unforgettable</span>
            </h1>

            {/* Typewriter Rotating Specialty */}
            <div style={{ marginBottom: '22px' }}>
              <TypewriterText />
            </div>

            {/* Subcopy */}
            <p
              style={{
                fontSize: 'clamp(16px, 1.4vw, 17.5px)',
                lineHeight: 1.68,
                color: '#57534E',
                fontWeight: 400,
                maxWidth: '62ch',
                marginBottom: '32px',
              }}
            >
              From scroll-stopping CGI & VFX campaigns to high-performance web applications, viral brand identities, performance marketing, and grand-scale event planning & management — we engineer unmissable experiences that drive real growth.
            </p>

            {/* Pill CTAs */}
            <div className="hero-cta-group" style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '36px' }}>
              <Link href="#contact" className="candy-btn-primary">
                <span>Get Started</span>
                <ArrowRight size={15} strokeWidth={2} />
              </Link>
              <Link href="#portfolio" className="candy-btn-secondary">
                <span>View Work</span>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {socialAvatars.map((src, idx) => (
                  <div
                    key={idx}
                    style={{
                      position: 'relative',
                      width: '40px',
                      height: '40px',
                      borderRadius: '999px',
                      overflow: 'hidden',
                      border: '2px solid #F6F4EF',
                      marginLeft: idx === 0 ? 0 : '-12px',
                      backgroundColor: '#FFFFFF',
                    }}
                  >
                    <Image src={src} alt="Client" fill sizes="40px" style={{ objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#E85D3F', fontSize: '13px', letterSpacing: '2px' }}>
                  ★★★★★
                </div>
                <div style={{ fontSize: '13px', color: '#57534E', fontWeight: 500 }}>
                  Zero Bloat Code · Milestone-Backed · Top 1% Execution
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols): Elevated White Feature Card */}
          <div className="hero-split-right" style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                width: '100%',
                maxWidth: '440px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E0D8',
                borderRadius: '20px',
                padding: '24px',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '14px', borderBottom: '1px solid #E5E0D8' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span className="mono-label" style={{ fontSize: '10.5px', fontWeight: 500, color: '#E85D3F' }}>
                    OUR STACK
                  </span>
                  <span
                    style={{
                      fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                      fontSize: '17px',
                      fontWeight: 600,
                      color: '#1A1A1A',
                      letterSpacing: '-0.015em',
                    }}
                  >
                    Services & Pillars
                  </span>
                </div>
                <span className="badge-pill" style={{ fontSize: '10px', padding: '5px 12px' }}>
                  9 SPECIALTIES
                </span>
              </div>

              {/* Scrolling Window with Vertical Mask */}
              <div
                style={{
                  height: '280px',
                  overflow: 'hidden',
                  position: 'relative',
                  maskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
                }}
              >
                <div
                  className="animate-scroll-vertical"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    animation: 'scrollVerticalDownToUp 16s linear infinite',
                    willChange: 'transform',
                  }}
                >
                  {[...pillarItems, ...pillarItems].map((item, idx) => (
                    <Link
                      key={idx}
                      href="/services"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: '#F6F4EF',
                        border: '1px solid #E5E0D8',
                        borderRadius: '12px',
                        padding: '10px 14px',
                        textDecoration: 'none',
                        transition: 'border-color 0.2s ease, background-color 0.2s ease',
                      }}
                      className="hover:border-[#E85D3F] hover:bg-[#FDF1ED]"
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span
                          className="mono-label"
                          style={{
                            fontSize: '11px',
                            fontWeight: 600,
                            color: '#E85D3F',
                          }}
                        >
                          {item.num}
                        </span>
                        <span
                          style={{
                            fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                            fontSize: '14px',
                            fontWeight: 500,
                            color: '#1A1A1A',
                          }}
                        >
                          {item.title}
                        </span>
                      </div>
                      <span
                        className="mono-label"
                        style={{
                          fontSize: '10px',
                          fontWeight: 500,
                          backgroundColor: '#FFFFFF',
                          border: '1px solid #E5E0D8',
                          borderRadius: '999px',
                          padding: '3px 10px',
                          color: '#57534E',
                        }}
                      >
                        {item.tag}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Full-Width Deep Charcoal Contrast Band Directly Beneath Hero ── */}
      <section
        style={{
          backgroundColor: '#1A1A1A',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          padding: '0 16px',
        }}
      >
        <div className="container-tech">
          <div className="stats-band-grid">
            {statsData.map(({ target, suffix, label, caption }, idx) => (
              <ScrollReveal key={label} delay={idx * 80}>
                <div className="stats-band-item">
                  <div
                    className="mono-label"
                    style={{
                      fontSize: '11px',
                      fontWeight: 500,
                      color: '#E85D3F',
                      marginBottom: '12px',
                    }}
                  >
                    {label}
                  </div>
                  <CountUpStat target={target} suffix={suffix} />
                  <div
                    style={{
                      fontSize: '13px',
                      color: '#A8A29E',
                      marginTop: '10px',
                      fontWeight: 400,
                    }}
                  >
                    {caption}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
