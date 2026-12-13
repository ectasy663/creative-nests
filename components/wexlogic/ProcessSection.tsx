'use client'

import { ScrollReveal } from './ScrollReveal'

interface ProcessStep {
  step: string
  title: string
  desc: string
  tag: string
}

const steps: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Audit',
    desc: 'In-depth analysis of your current infrastructure, bottlenecks, and growth opportunities.',
    tag: 'ARCHITECTURE · TELEMETRY',
  },
  {
    step: '02',
    title: 'Architecture Blueprint',
    desc: 'Interactive wireframes, modern technical stack selection, and playful UI/UX design mapping.',
    tag: 'SYSTEMS · WIREFRAMES',
  },
  {
    step: '03',
    title: 'High-Fidelity Build',
    desc: 'Agile development, Next.js optimization, and photorealistic 3D CGI frame compositions.',
    tag: 'ENGINEERING · 3D CGI',
  },
  {
    step: '04',
    title: 'Stress Testing & Q/A',
    desc: 'Rigorous cross-device performance testing, security audits, and sub-second speed tuning.',
    tag: 'QA · BENCHMARKS',
  },
  {
    step: '05',
    title: 'Launch & Scale',
    desc: 'Zero-downtime deployment with live cohort tracking, post-launch analytics, and growth iteration.',
    tag: 'DEPLOY · GROWTH',
  },
]

export function ProcessSection() {
  return (
    <section
      id="process"
      className="section-shell"
      style={{
        backgroundColor: '#F6F4EF',
        borderBottom: '1px solid #E5E0D8',
      }}
    >
      <div className="container-tech">
        {/* Centered Section Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            marginBottom: '64px',
            gap: '16px',
          }}
        >
          <span className="badge-pill">HOW WE BUILD</span>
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
            Process of <span style={{ color: '#E85D3F' }}>Work</span>
          </h2>
          <p
            style={{
              fontSize: '17px',
              color: '#57534E',
              maxWidth: '62ch',
              margin: 0,
              lineHeight: 1.68,
            }}
          >
            We follow a transparent, metric-driven workflow designed to remove friction,
            eliminate guesswork, and deliver delightful digital products.
          </p>
        </div>

        {/* 3-Column Card Grid */}
        <div className="process-steps-grid">
          {steps.map((item, idx) => (
            <ScrollReveal key={item.step} delay={idx * 80} style={{ height: '100%' }}>
              <div
                className="sticker-card"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  gap: '20px',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '20px',
                    }}
                  >
                    <span className="index-ghost">{item.step}</span>
                    <span
                      className="mono-label"
                      style={{
                        fontSize: '11px',
                        fontWeight: 500,
                        color: '#E85D3F',
                      }}
                    >
                      STEP {item.step}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
                      fontSize: '22px',
                      fontWeight: 600,
                      color: '#1A1A1A',
                      marginBottom: '10px',
                      lineHeight: 1.25,
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '15.5px',
                      color: '#57534E',
                      lineHeight: 1.68,
                      margin: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>

                <div
                  className="mono-label"
                  style={{
                    fontSize: '11px',
                    color: '#78716C',
                    paddingTop: '16px',
                    borderTop: '1px solid #E5E0D8',
                  }}
                >
                  {item.tag}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
