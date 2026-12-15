import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export function DirectAnswerSection({
  badge = 'QUICK ANSWER',
  question,
  answer,
  links,
  backgroundColor = '#FFFDF5',
  compact = false,
}: {
  badge?: string
  question: string
  answer: string
  links?: { label: string; href: string }[]
  backgroundColor?: string
  compact?: boolean
}) {
  if (compact) {
    return (
      <div
        className="sticker-card"
        style={{
          padding: '24px 28px',
          backgroundColor: '#FEFCE8',
          border: '2px solid #1E293B',
          borderRadius: '20px',
          boxShadow: '5px 5px 0px #1E293B',
          marginBottom: '36px',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <span className="badge-pill badge-yellow" style={{ fontSize: '10.5px', padding: '4px 10px' }}>
            <Sparkles size={12} className="text-[#1E293B]" />
            {badge}
          </span>
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-outfit), system-ui, sans-serif',
            fontSize: 'clamp(20px, 2.5vw, 26px)',
            fontWeight: 900,
            color: '#1E293B',
            marginBottom: '10px',
            lineHeight: 1.25,
          }}
        >
          {question}
        </h2>
        <p
          style={{
            fontSize: '15.5px',
            lineHeight: 1.7,
            color: '#334155',
            fontWeight: 600,
            margin: 0,
          }}
        >
          {answer}
        </p>
        {links && links.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '16px' }}>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="candy-btn-secondary"
                style={{ padding: '7px 14px', fontSize: '12px' }}
              >
                <span>{l.label}</span>
                <ArrowRight size={12} strokeWidth={2.5} />
              </Link>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <section
      style={{
        backgroundColor,
        padding: '44px 16px',
        borderBottom: '2px solid #1E293B',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 6px', boxSizing: 'border-box' }}>
        <div
          className="sticker-card"
          style={{
            padding: 'clamp(24px, 3vw, 36px)',
            backgroundColor: '#FEFCE8',
            border: '2px solid #1E293B',
            borderRadius: '24px',
            boxShadow: '6px 6px 0px #1E293B',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span className="badge-pill badge-yellow" style={{ fontSize: '11px', padding: '4px 12px' }}>
              <Sparkles size={12} className="text-[#1E293B]" />
              {badge}
            </span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-outfit), system-ui, sans-serif',
              fontSize: 'clamp(24px, 3vw, 34px)',
              fontWeight: 900,
              color: '#1E293B',
              marginBottom: '12px',
              lineHeight: 1.2,
              letterSpacing: '-0.5px',
            }}
          >
            {question}
          </h2>
          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.75,
              color: '#334155',
              fontWeight: 600,
              margin: 0,
              maxWidth: '90ch',
            }}
          >
            {answer}
          </p>
          {links && links.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="candy-btn-secondary"
                  style={{ padding: '8px 18px', fontSize: '13px' }}
                >
                  <span>{l.label}</span>
                  <ArrowRight size={13} strokeWidth={2.5} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
