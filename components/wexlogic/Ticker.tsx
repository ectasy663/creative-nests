'use client'

const items = [
  'CGI & VFX Ads',
  'Web & App Dev',
  'Brand Identity',
  'Event Planning & Mgmt',
  'SEO Growth',
  'Paid Meta & TikTok',
  'Bespoke CRM / ERP',
]

function TickerItem({ text, i }: { text: string; i: number }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center' }}>
      <span
        className="mono-label"
        style={{
          fontSize: '12px',
          fontWeight: 500,
          color: i % 2 === 0 ? '#1A1A1A' : '#57534E',
          padding: '0 22px',
        }}
      >
        {text}
      </span>
      <span
        style={{
          color: '#D6D0C4',
          padding: '0 4px',
          fontSize: '12px',
          fontWeight: 500,
        }}
        aria-hidden="true"
      >
        /
      </span>
    </div>
  )
}

export function Ticker() {
  const doubled = [...items, ...items, ...items, ...items]

  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E5E0D8',
        borderTop: '1px solid #E5E0D8',
        padding: '16px 0',
        overflow: 'hidden',
        position: 'relative',
        width: '100%',
      }}
      aria-hidden="true"
    >
      <div
        className="animate-ticker-ltr"
        style={{
          display: 'inline-flex',
          whiteSpace: 'nowrap',
          width: 'max-content',
          animation: 'tickerMoveLTR 22s linear infinite',
          willChange: 'transform',
        }}
      >
        {doubled.map((text, i) => (
          <TickerItem key={i} text={text} i={i} />
        ))}
      </div>
    </div>
  )
}
