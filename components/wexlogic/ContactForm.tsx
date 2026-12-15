'use client'

import { useState } from 'react'
import { HelpCircle } from 'lucide-react'
import { QuickBrief } from './QuickBrief'
import { faqData } from '@/lib/faq'


export function ContactForm() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  return (
    <>
      {/* QUICK BRIEF: tap-to-choose contact form */}
      <QuickBrief />

      {/* FAQ SECTION */}
      <section
        style={{
          padding: '48px 16px',
          width: '100%',
          maxWidth: '1560px',
          margin: '0 auto',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <span className="badge-pill badge-pink">
              <HelpCircle size={13} className="text-white" />
              CLEAR ANSWERS
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Outfit', system-ui, sans-serif",
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 900,
              color: '#1E293B',
              letterSpacing: '-1px',
            }}
          >
            Frequently Asked{' '}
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
              Questions
            </span>
          </h2>
        </div>

        <div style={{ maxWidth: '1080px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {faqData.map((faq, index) => {
            const isOpen = activeFaq === index
            return (
              <div
                key={index}
                className="sticker-card"
                style={{
                  backgroundColor: isOpen ? '#FEF08A' : '#FFFFFF',
                  border: '2px solid #1E293B',
                  borderRadius: '18px',
                  padding: '22px 26px',
                  boxShadow: isOpen ? '5px 5px 0px #1E293B' : '3px 3px 0px #1E293B',
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
                onClick={() => setActiveFaq(isOpen ? null : index)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
                  <h3
                    style={{
                      fontFamily: "'Outfit', system-ui, sans-serif",
                      fontSize: '16px',
                      fontWeight: 800,
                      color: '#1E293B',
                      margin: 0,
                    }}
                  >
                    {faq.question}
                  </h3>
                  <div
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
                  </div>
                </div>
                {isOpen && (
                  <div
                    style={{
                      marginTop: '14px',
                      fontSize: '14px',
                      lineHeight: 1.65,
                      color: '#334155',
                      borderTop: '2px solid #1E293B',
                      paddingTop: '14px',
                      fontWeight: 500,
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
