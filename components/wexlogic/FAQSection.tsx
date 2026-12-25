'use client'

import { useId, useState } from 'react'
import { HelpCircle } from 'lucide-react'
import type { FAQItem } from '@/lib/faq'

export function FAQSection({
  faqs,
  titleLead = 'Frequently Asked',
  titleHighlight = 'Questions',
  subtitle,
  badge = 'CLEAR ANSWERS',
  defaultOpenIndex = 0,
  backgroundColor = '#FFFDF5',
  borderBottom = true,
}: {
  faqs: FAQItem[]
  titleLead?: string
  titleHighlight?: string
  subtitle?: string
  badge?: string
  defaultOpenIndex?: number | null
  backgroundColor?: string
  borderBottom?: boolean
}) {
  const [activeFaq, setActiveFaq] = useState<number | null>(defaultOpenIndex)
  const baseId = useId()

  if (!faqs || faqs.length === 0) return null

  return (
    <section
      style={{
        backgroundColor,
        padding: '52px 16px',
        width: '100%',
        boxSizing: 'border-box',
        borderBottom: borderBottom ? '2px solid #1E293B' : undefined,
      }}
    >
      <div style={{ maxWidth: '1560px', margin: '0 auto', padding: '0 6px', boxSizing: 'border-box' }}>
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <span className="badge-pill badge-pink">
              <HelpCircle size={13} className="text-white" />
              {badge}
            </span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-outfit), system-ui, sans-serif',
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 900,
              color: '#1E293B',
              letterSpacing: '-1px',
              margin: 0,
            }}
          >
            {titleLead}{' '}
            <span
              style={{
                backgroundColor: '#FBBF24',
                padding: '2px 14px',
                borderRadius: '12px',
                border: '2px solid #1E293B',
                boxShadow: '3px 3px 0px #1E293B',
                display: 'inline-block',
                transform: 'rotate(1deg)',
              }}
            >
              {titleHighlight}
            </span>
          </h2>
          {subtitle && (
            <p
              style={{
                fontSize: '15.5px',
                color: '#475569',
                maxWidth: '640px',
                margin: '16px auto 0',
                lineHeight: 1.6,
                fontWeight: 500,
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div style={{ maxWidth: '1080px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index
            const panelId = `${baseId}-panel-${index}`
            const btnId = `${baseId}-btn-${index}`
            return (
              <div
                key={faq.question}
                className="sticker-card"
                style={{
                  backgroundColor: isOpen ? '#FEF08A' : '#FFFFFF',
                  border: '2px solid #1E293B',
                  borderRadius: '18px',
                  padding: '20px 24px',
                  boxShadow: isOpen ? '5px 5px 0px #1E293B' : '3px 3px 0px #1E293B',
                  transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                    fontSize: '16.5px',
                    fontWeight: 800,
                    color: '#1E293B',
                    margin: 0,
                  }}
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    style={{
                      width: '100%',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      margin: 0,
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '16px',
                      textAlign: 'left',
                      font: 'inherit',
                      color: 'inherit',
                    }}
                  >
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: '#FFFFFF',
                        border: '1.5px solid #1E293B',
                        boxShadow: '1.5px 1.5px 0px #1E293B',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '16px',
                        fontWeight: 900,
                        color: '#1E293B',
                        transform: isOpen ? 'rotate(45deg)' : 'none',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    >
                      ＋
                    </span>
                  </button>
                </h3>
                {/* Always rendered in SSR DOM for search & AI crawlers; visually toggled when collapsed */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  style={{
                    marginTop: '14px',
                    fontSize: '14.5px',
                    lineHeight: 1.7,
                    color: '#334155',
                    borderTop: '2px solid #1E293B',
                    paddingTop: '14px',
                    fontWeight: 500,
                  }}
                >
                  {faq.answer}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
