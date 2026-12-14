import Link from 'next/link'
import { Header } from './Header'
import { Footer } from './Footer'
import { ArrowLeft, Sparkles } from 'lucide-react'

export interface LegalSection {
  num: string
  title: string
  paragraphs: string[]
  bullets?: string[]
}

interface LegalLayoutProps {
  badge: string
  titleLead: string
  titleHighlight: string
  highlightBg?: string
  highlightColor?: string
  lastUpdated: string
  intro: string
  sections: LegalSection[]
  extraContent?: React.ReactNode
}

export function LegalLayout({
  badge,
  titleLead,
  titleHighlight,
  highlightBg = '#FBBF24',
  highlightColor = '#1E293B',
  lastUpdated,
  intro,
  sections,
  extraContent,
}: LegalLayoutProps) {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />

      <section
        style={{
          backgroundColor: '#FFFDF5',
          padding: '40px 16px 72px',
          borderBottom: '2px solid #1E293B',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '1040px',
            margin: '0 auto',
            padding: '0 6px',
            boxSizing: 'border-box',
          }}
        >
          {/* Breadcrumb & Badge */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap' }}>
            <Link href="/" className="candy-btn-secondary" style={{ padding: '8px 18px', fontSize: '12px' }}>
              <ArrowLeft size={13} strokeWidth={2.5} />
              <span>BACK TO HOME</span>
            </Link>
            <span className="badge-pill badge-violet">
              <Sparkles size={13} className="text-white" />
              {badge}
            </span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontFamily: "'Outfit', system-ui, sans-serif",
              fontSize: 'clamp(36px, 5.5vw, 60px)',
              fontWeight: 900,
              color: '#1E293B',
              letterSpacing: '-1px',
              lineHeight: 1.1,
              marginBottom: '16px',
            }}
          >
            {titleLead}{' '}
            <span
              style={{
                backgroundColor: highlightBg,
                color: highlightColor,
                padding: '2px 14px',
                borderRadius: '14px',
                border: '2px solid #1E293B',
                boxShadow: '3px 3px 0px #1E293B',
                display: 'inline-block',
              }}
            >
              {titleHighlight}
            </span>
          </h1>

          <div
            style={{
              fontFamily: "'Outfit', system-ui, sans-serif",
              fontSize: '12px',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              color: '#64748B',
              fontWeight: 800,
              marginBottom: '24px',
            }}
          >
            Last Updated: {lastUpdated} · WexLogic Digital Studio
          </div>

          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.7,
              color: '#334155',
              fontWeight: 500,
              marginBottom: '36px',
              maxWidth: '72ch',
            }}
          >
            {intro}
          </p>

          {/* Policy Sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {sections.map((section) => (
              <div
                key={section.num}
                className="sticker-card"
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #1E293B',
                  borderRadius: '20px',
                  padding: '28px',
                  boxShadow: '5px 5px 0px #1E293B',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                  <span
                    style={{
                      fontFamily: "'Outfit', system-ui, sans-serif",
                      fontSize: '12px',
                      fontWeight: 900,
                      backgroundColor: '#F5F3FF',
                      color: '#7C3AED',
                      border: '1.5px solid #1E293B',
                      borderRadius: '9999px',
                      padding: '3px 10px',
                    }}
                  >
                    {section.num}
                  </span>
                  <h2
                    style={{
                      fontFamily: "'Outfit', system-ui, sans-serif",
                      fontSize: '20px',
                      fontWeight: 800,
                      color: '#1E293B',
                      margin: 0,
                      letterSpacing: '-0.3px',
                    }}
                  >
                    {section.title}
                  </h2>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      style={{
                        fontSize: '14.5px',
                        lineHeight: 1.7,
                        color: '#475569',
                        fontWeight: 500,
                        margin: 0,
                      }}
                    >
                      {p}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul
                      style={{
                        margin: '4px 0 0',
                        paddingLeft: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        color: '#475569',
                        fontSize: '14.5px',
                        lineHeight: 1.65,
                        fontWeight: 500,
                      }}
                    >
                      {section.bullets.map((b, idx) => (
                        <li key={idx} style={{ listStyleType: 'disc' }}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          {extraContent}

          {/* Quick Legal Navigation */}
          <div
            style={{
              marginTop: '36px',
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '24px',
              borderTop: '2px solid #E2E8F0',
            }}
          >
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link href="/privacy-policy" className="candy-btn-secondary" style={{ padding: '8px 18px', fontSize: '12px' }}>
                Privacy Policy
              </Link>
              <Link href="/cookies" className="candy-btn-secondary" style={{ padding: '8px 18px', fontSize: '12px' }}>
                Cookies Policy
              </Link>
              <Link href="/terms" className="candy-btn-secondary" style={{ padding: '8px 18px', fontSize: '12px' }}>
                Terms & Conditions
              </Link>
            </div>
            <Link href="/contact" className="candy-btn-primary" style={{ padding: '10px 22px', fontSize: '13px' }}>
              Contact Legal Team
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
