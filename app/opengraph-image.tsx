import { ImageResponse } from 'next/og'

// Default social share image (Facebook, WhatsApp, LinkedIn, X) for every page
// that does not set its own.
export const alt = 'WexLogic: Social Media Marketing & Web Development Agency'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const SERVICES = ['Social Media', 'Reels', 'Meta Ads', 'SEO', 'CGI & VFX', 'Branding', 'Web & Apps', 'CRM / ERP']
const CHIP_COLORS = ['#8B5CF6', '#F472B6', '#34D399', '#FFFFFF']

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          backgroundColor: '#FFD23F', padding: '64px 72px', color: '#1E293B', fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', width: 72, height: 72,
              borderRadius: 18, backgroundColor: '#1E293B', color: '#FFD23F', fontSize: 44, fontWeight: 900,
            }}
          >
            W
          </div>
          <div style={{ display: 'flex', fontSize: 48, fontWeight: 900, letterSpacing: -1 }}>WexLogic</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 68, fontWeight: 900, lineHeight: 1.05, letterSpacing: -2 }}>
            Social Media Marketing
          </div>
          <div style={{ display: 'flex', fontSize: 68, fontWeight: 900, lineHeight: 1.05, letterSpacing: -2 }}>
            &amp; Web Development Agency
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {SERVICES.map((s, i) => (
            <div
              key={s}
              style={{
                display: 'flex', padding: '10px 20px', borderRadius: 999, border: '3px solid #1E293B',
                backgroundColor: CHIP_COLORS[i % CHIP_COLORS.length],
                color: CHIP_COLORS[i % CHIP_COLORS.length] === '#8B5CF6' ? '#FFFFFF' : '#1E293B',
                fontSize: 26, fontWeight: 800,
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
