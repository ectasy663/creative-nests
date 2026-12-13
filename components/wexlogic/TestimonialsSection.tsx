'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const testimonials = [
  {
    text: "WexLogic took our vision and amplified it by 10x. The cinematic CGI ads they produced resulted in our biggest sales quarter ever, driving massive viral engagement across Instagram and TikTok.",
    author: "Sarah Jenkins",
    role: "CMO, TechNova",
    metrics: "+340% Traffic Lift",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
  },
  {
    text: "Their approach to digital layouts helped us stand out in a sea of boring corporate templates. They built a custom Next.js storefront that loads in 0.8 seconds and cut our bounce rate in half.",
    author: "David Chen",
    role: "Founder, Disrupt Corp",
    metrics: "-45% Bounce Rate",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
  },
  {
    text: "The custom CRM integrations they executed solved our lead leakage problem completely. Their workflow automations run flawlessly and save our remote sales agents hours of manual work every single day.",
    author: "Emily Ross",
    role: "Director of Ops, Solara",
    metrics: "+42% Conversion Speed",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
  },
  {
    text: "Nova Logistics' ledger and tracking systems are now lightning fast and rock solid. The offline-first design allows our warehouse operators to record fleet activities without any sync delay.",
    author: "Marcus Vance",
    role: "COO, Nova Logistics",
    metrics: "99.98% Inventory Sync",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const current = testimonials[activeIdx]

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length)
  }

  return (
    <section
      id="testimonies"
      className="section-shell"
      style={{
        backgroundColor: '#F6F4EF',
        borderBottom: '1px solid #E5E0D8',
      }}
    >
      <div className="container-tech">
        {/* Centered Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '56px',
            gap: '14px',
          }}
        >
          <span className="badge-pill">CLIENT STORIES</span>
          <h2
            style={{
              fontFamily: "'IBM Plex Serif', Georgia, serif",
              fontSize: 'clamp(36px, 5vw, 56px)',
              fontWeight: 400,
              color: '#1A1A1A',
              letterSpacing: '-0.025em',
              lineHeight: 1.08,
              margin: 0,
            }}
          >
            Client <span style={{ color: '#E85D3F' }}>Testimonies</span>
          </h2>
          <div className="mono-label" style={{ fontSize: '11px', fontWeight: 500, color: '#57534E' }}>
            Verified Outcomes · Real Founders
          </div>
        </div>

        {/* One Large Centered Quote Card */}
        <div
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E0D8',
            borderRadius: '20px',
            padding: 'clamp(28px, 5vw, 52px)',
            transition: 'opacity 0.25s ease-out',
          }}
        >
          {/* Top Row: 5-Star Rating Pill + Metric */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '32px',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                backgroundColor: '#FDF1ED',
                border: '1px solid #F5C2B6',
                color: '#E85D3F',
                padding: '6px 14px',
                borderRadius: '999px',
                fontSize: '13px',
                letterSpacing: '2px',
              }}
            >
              {Array.from({ length: current.rating }).map((_, idx) => (
                <span key={idx}>★</span>
              ))}
            </div>

            <span
              className="mono-label"
              style={{
                fontSize: '11px',
                fontWeight: 500,
                color: '#E85D3F',
                backgroundColor: '#F6F4EF',
                border: '1px solid #E5E0D8',
                padding: '6px 14px',
                borderRadius: '999px',
              }}
            >
              {current.metrics}
            </span>
          </div>

          {/* Quote */}
          <p
            style={{
              fontFamily: "'IBM Plex Serif', Georgia, serif",
              fontSize: 'clamp(20px, 2.4vw, 26px)',
              fontWeight: 400,
              color: '#1A1A1A',
              lineHeight: 1.48,
              marginBottom: '36px',
            }}
          >
            “{current.text}”
          </p>

          {/* Bottom Row */}
          <div
            style={{
              borderTop: '1px solid #E5E0D8',
              paddingTop: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '20px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div
                style={{
                  position: 'relative',
                  width: '72px',
                  height: '72px',
                  borderRadius: '999px',
                  overflow: 'hidden',
                  border: '1px solid #E5E0D8',
                  flexShrink: 0,
                }}
              >
                <Image
                  src={current.avatar}
                  alt={current.author}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="72px"
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                    fontSize: '17px',
                    fontWeight: 600,
                    color: '#1A1A1A',
                  }}
                >
                  {current.author}
                </div>
                <div style={{ fontSize: '14px', color: '#57534E', fontWeight: 400, marginTop: '2px' }}>
                  {current.role}
                </div>
              </div>
            </div>

            {/* Pagination "1 / 4" + Prev/Next Circular Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span
                className="mono-label"
                style={{ fontSize: '12px', fontWeight: 500, color: '#57534E', marginRight: '4px' }}
              >
                {activeIdx + 1} / {testimonials.length}
              </span>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={handlePrev}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '999px',
                  border: '1px solid #E5E0D8',
                  backgroundColor: '#FFFFFF',
                  color: '#1A1A1A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                className="hover:border-[#E85D3F] hover:text-[#E85D3F]"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={handleNext}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '999px',
                  border: '1px solid #E5E0D8',
                  backgroundColor: '#FFFFFF',
                  color: '#1A1A1A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                className="hover:border-[#E85D3F] hover:text-[#E85D3F]"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Philosophy Quote Banner */}
        <div
          style={{
            marginTop: '48px',
            padding: '44px 32px',
            textAlign: 'center',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E0D8',
            borderRadius: '20px',
          }}
        >
          <div
            style={{
              fontFamily: "'IBM Plex Serif', Georgia, serif",
              fontSize: 'clamp(24px, 3.6vw, 40px)',
              color: '#1A1A1A',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              lineHeight: 1.25,
            }}
          >
            “Design is not just what it looks like.{' '}
            <span style={{ color: '#E85D3F' }}>Design is how it works.</span>”
          </div>
        </div>
      </div>
    </section>
  )
}
