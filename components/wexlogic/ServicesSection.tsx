'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Play } from 'lucide-react'
import { ScrollReveal } from './ScrollReveal'

function ServiceRow({
  num,
  slug,
  title,
  subtitle,
  desc,
  features,
  videoUrl,
  image,
  index = 0,
}: {
  num: string
  slug: string
  title: string
  subtitle?: string
  desc: string
  features?: string[]
  videoUrl: string
  image: string
  index?: number
}) {
  const [videoLoaded, setVideoLoaded] = useState(false)
  const isReversed = index % 2 === 1
  const tagLine =
    features && features.length > 0
      ? features.slice(0, 3).join(' · ')
      : subtitle || 'Engineering · Production · Scale'

  return (
    <ScrollReveal delay={Math.min(index * 70, 280)}>
      <div className={`service-row-grid ${isReversed ? 'service-row-reversed' : ''}`}>
        {/* Image / Video Frame (16:10, radius 20px) */}
        <div className="service-row-media">
          <div
            style={{
              width: '100%',
              aspectRatio: '16 / 10',
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E0D8',
              cursor: 'pointer',
            }}
            className="group"
            onMouseEnter={() => setVideoLoaded(true)}
            onFocus={() => setVideoLoaded(true)}
          >
            {/* Floating Badge Chip Top-Left */}
            <div
              className="mono-label"
              style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                zIndex: 10,
                backgroundColor: '#E85D3F',
                color: '#FFFFFF',
                fontSize: '11px',
                fontWeight: 500,
                padding: '6px 14px',
                borderRadius: '999px',
              }}
            >
              {num}
            </div>

            {!videoLoaded && (
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: 'cover', transition: 'transform 0.35s ease-out' }}
                className="group-hover:scale-[1.03]"
              />
            )}
            {videoLoaded && (
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="none"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              >
                <source src={videoUrl} type="video/mp4" />
              </video>
            )}

            {!videoLoaded && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(10, 10, 10, 0.16)',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '999px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E0D8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#1A1A1A',
                    transition: 'transform 0.2s ease',
                  }}
                  className="group-hover:scale-110"
                >
                  <Play size={16} fill="#1A1A1A" className="ml-0.5" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Text Side */}
        <div className="service-row-content" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px' }}>
            <span className="index-ghost">{num}</span>
            <span className="mono-label" style={{ fontSize: '11px', fontWeight: 500, color: '#E85D3F' }}>
              {subtitle || `Capability ${num}`}
            </span>
          </div>

          <h3
            style={{
              fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
              fontSize: 'clamp(24px, 2.8vw, 32px)',
              fontWeight: 600,
              color: '#1A1A1A',
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            {title}
          </h3>

          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.68,
              color: '#57534E',
              fontWeight: 400,
              maxWidth: '60ch',
              margin: 0,
            }}
          >
            {desc}
          </p>

          <div
            className="mono-label"
            style={{
              fontSize: '11.5px',
              color: '#78716C',
              fontWeight: 500,
              paddingTop: '4px',
            }}
          >
            {tagLine}
          </div>

          <div style={{ paddingTop: '8px' }}>
            <Link
              href={`/services/${slug}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                fontWeight: 500,
                color: '#1A1A1A',
                textDecoration: 'underline',
                textUnderlineOffset: '5px',
                textDecorationColor: '#E85D3F',
                textDecorationThickness: '1.5px',
              }}
              className="group hover:text-[#E85D3F] transition-colors"
            >
              <span>Explore Capabilities</span>
              <ArrowRight size={15} strokeWidth={2} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </ScrollReveal>
  )
}

export function ServicesSection({
  services,
  featuredOnly = false,
  isFirstSection = false,
}: {
  services: any[]
  featuredOnly?: boolean
  isFirstSection?: boolean
}) {
  const displayedServices = featuredOnly ? services.slice(0, 3) : services

  return (
    <section
      id="services"
      className="section-shell"
      style={{
        backgroundColor: '#F6F4EF',
        paddingTop: isFirstSection ? '72px' : undefined,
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
            marginBottom: '48px',
            gap: '14px',
          }}
        >
          <span className="badge-pill">
            {featuredOnly ? 'Core Capabilities' : 'All 9 Services'}
          </span>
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
            Our Next-Gen <span style={{ color: '#E85D3F' }}>Services</span>
          </h2>
          <div className="mono-label" style={{ fontSize: '11px', fontWeight: 500, color: '#57534E' }}>
            {featuredOnly ? 'Scale-Ready Solutions' : 'Full Digital Production'}
          </div>
        </div>

        {/* Alternating Service Rows */}
        <div>
          {displayedServices.map((service, index) => (
            <ServiceRow
              key={service.num}
              num={service.num}
              slug={service.slug}
              title={service.title}
              subtitle={service.subtitle}
              desc={service.desc}
              features={service.features}
              videoUrl={service.videoUrl}
              image={service.image}
              index={index}
            />
          ))}
        </div>

        {featuredOnly && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '56px' }}>
            <Link href="/services" className="candy-btn-primary">
              <span>View All Services</span>
              <ArrowRight size={15} strokeWidth={2.2} />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
