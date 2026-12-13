import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface CTABannerProps {
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
  /** When true, hides the action buttons (used as a page intro) */
  introOnly?: boolean
}

export function CTABanner({
  primaryLabel = 'Book Free Call',
  primaryHref = '/contact',
  secondaryLabel,
  secondaryHref,
  introOnly = false,
}: CTABannerProps) {
  return (
    <section
      style={{
        backgroundColor: '#1A1A1A',
        padding: 'clamp(72px, 8vw, 112px) 24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        color: '#FFFFFF',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div className="container-tech" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span
            className="mono-label"
            style={{
              fontSize: '11px',
              fontWeight: 500,
              color: '#E85D3F',
              border: '1px solid rgba(232, 93, 63, 0.4)',
              backgroundColor: 'rgba(232, 93, 63, 0.08)',
              padding: '6px 16px',
              borderRadius: '999px',
              marginBottom: '24px',
            }}
          >
            LET&apos;S WORK TOGETHER
          </span>

          <h2
            style={{
              fontFamily: "'IBM Plex Serif', Georgia, serif",
              fontSize: 'clamp(40px, 6.5vw, 72px)',
              fontWeight: 400,
              color: '#FFFFFF',
              lineHeight: 1.05,
              marginBottom: '20px',
              letterSpacing: '-0.025em',
            }}
          >
            READY TO <span style={{ color: '#E85D3F' }}>DOMINATE</span>
          </h2>

          <p
            style={{
              fontSize: '17px',
              lineHeight: 1.65,
              color: '#D6D0C4',
              maxWidth: '58ch',
              margin: '0 auto 36px',
            }}
          >
            Scale your digital presence with high-converting CGI ads, sub-second Next.js applications, and automated enterprise systems.
          </p>

          {!introOnly && (
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                href={primaryHref}
                style={{
                  backgroundColor: '#E85D3F',
                  color: '#FFFFFF',
                  borderRadius: '999px',
                  padding: '14px 30px',
                  fontSize: '14px',
                  fontWeight: 500,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'transform 0.2s ease, background-color 0.2s ease',
                }}
                className="hover:-translate-y-0.5 hover:bg-[#D44C2F]"
              >
                <span>{primaryLabel}</span>
                <ArrowRight size={15} strokeWidth={2} />
              </Link>

              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  style={{
                    backgroundColor: 'transparent',
                    color: '#FFFFFF',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '999px',
                    padding: '14px 30px',
                    fontSize: '14px',
                    fontWeight: 500,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease',
                  }}
                  className="hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
                >
                  <span>{secondaryLabel}</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
