import type { Metadata } from 'next'
import { LegalLayout, LegalSection } from '@/components/wexlogic/LegalLayout'
import { CookieSettingsButton } from '@/components/wexlogic/CookieConsent'
import { OG_IMAGE_URL, SITE_URL } from '@/lib/seo'

const TITLE = 'Cookies Policy & Consent Preferences'
const DESCRIPTION =
  'Learn how WexLogic uses strictly necessary cookies, Vercel Analytics telemetry, and UI preference storage on wexlogic.com, and manage your consent anytime.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/cookies`,
  },
  openGraph: {
    title: `${TITLE} | WexLogic`,
    description: DESCRIPTION,
    url: `${SITE_URL}/cookies`,
    type: 'website',
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `${TITLE} | WexLogic` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TITLE} | WexLogic`,
    description: DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
}

const sections: LegalSection[] = [
  {
    num: '01',
    title: 'What Are Cookies & Local Storage?',
    paragraphs: [
      'Cookies and browser storage entries (such as localStorage) are small data records stored on your device when you visit wexlogic.com. They enable core site functionality, remember your consent choices, and help us measure overall site speed and reliability.',
    ],
  },
  {
    num: '02',
    title: 'Categories of Cookies We Use',
    paragraphs: [
      'We organize cookies and browser storage into three clear categories:',
    ],
    bullets: [
      'Strictly Necessary (Always Active): Required for form submission security, navigation state, and storing your cookie consent choice.',
      'Performance & Analytics (Optional): Privacy-focused, aggregated page-view and Core Web Vitals telemetry via Vercel Analytics in production.',
      'Functional & UI Preferences (Optional): Preserves interactive portfolio filter selections and modal state while browsing.',
    ],
  },
  {
    num: '03',
    title: 'Third-Party Tracking & Advertising',
    paragraphs: [
      'WexLogic does not sell personal data or deploy intrusive cross-site advertising trackers on wexlogic.com. Optional analytics is strictly aggregated and only loaded when permitted by your preferences.',
    ],
  },
  {
    num: '04',
    title: 'How to Manage or Withdraw Consent',
    paragraphs: [
      'You can update or withdraw your non-essential cookie consent at any time using the "Manage Cookie Preferences" button below or the "Cookie Settings" link in the site footer, or by clearing cookies in your browser settings.',
    ],
  },
]

const cookieInventory = [
  {
    name: 'wexlogic_cookie_consent',
    provider: 'WexLogic (First-Party)',
    category: 'Strictly Necessary',
    purpose: 'Stores your consent preferences (necessary, analytics, UI preferences) so we respect your choice across visits.',
    retention: '180 days',
  },
  {
    name: 'Vercel Analytics',
    provider: 'Vercel Inc.',
    category: 'Performance & Analytics',
    purpose: 'Collects anonymized, aggregated page-view counts and Core Web Vitals performance telemetry.',
    retention: 'Session / Aggregated',
  },
  {
    name: 'UI Session State',
    provider: 'WexLogic (In-Memory)',
    category: 'Functional & UI',
    purpose: 'Maintains active portfolio category filters, mobile menu state, and project modal media selection.',
    retention: 'Browser Session',
  },
]

export default function CookiesPolicyPage() {
  const inventoryBlock = (
    <div
      className="sticker-card"
      style={{
        marginTop: '24px',
        backgroundColor: '#FFFFFF',
        border: '2px solid #1E293B',
        borderRadius: '20px',
        padding: '28px',
        boxShadow: '5px 5px 0px #1E293B',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', marginBottom: '20px' }}>
        <div>
          <span className="badge-pill badge-yellow" style={{ fontSize: '10.5px', padding: '4px 10px', marginBottom: '8px' }}>
            COOKIE INVENTORY
          </span>
          <h2 style={{ fontFamily: "var(--font-outfit), system-ui, sans-serif", fontSize: '20px', fontWeight: 800, color: '#1E293B', margin: 0 }}>
            Cookies & Storage Used on WexLogic
          </h2>
        </div>
        <CookieSettingsButton variant="button" />
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '580px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #1E293B', backgroundColor: '#F8FAFC' }}>
              <th style={{ padding: '12px 14px', fontFamily: "var(--font-outfit), system-ui, sans-serif", fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', color: '#1E293B' }}>Name</th>
              <th style={{ padding: '12px 14px', fontFamily: "var(--font-outfit), system-ui, sans-serif", fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', color: '#1E293B' }}>Provider</th>
              <th style={{ padding: '12px 14px', fontFamily: "var(--font-outfit), system-ui, sans-serif", fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', color: '#1E293B' }}>Category</th>
              <th style={{ padding: '12px 14px', fontFamily: "var(--font-outfit), system-ui, sans-serif", fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', color: '#1E293B' }}>Purpose</th>
              <th style={{ padding: '12px 14px', fontFamily: "var(--font-outfit), system-ui, sans-serif", fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', color: '#1E293B' }}>Retention</th>
            </tr>
          </thead>
          <tbody>
            {cookieInventory.map((row) => (
              <tr key={row.name} style={{ borderBottom: '1px solid #E2E8F0' }}>
                <td style={{ padding: '12px 14px', fontSize: '13px', fontWeight: 700, color: '#1E293B', fontFamily: 'monospace' }}>{row.name}</td>
                <td style={{ padding: '12px 14px', fontSize: '13px', fontWeight: 600, color: '#475569' }}>{row.provider}</td>
                <td style={{ padding: '12px 14px', fontSize: '12px', fontWeight: 700, color: '#7C3AED' }}>{row.category}</td>
                <td style={{ padding: '12px 14px', fontSize: '13px', lineHeight: 1.5, color: '#475569' }}>{row.purpose}</td>
                <td style={{ padding: '12px 14px', fontSize: '12.5px', fontWeight: 600, color: '#1E293B', whiteSpace: 'nowrap' }}>{row.retention}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )

  return (
    <LegalLayout
      badge="TRANSPARENCY"
      titleLead="Cookies"
      titleHighlight="Policy"
      highlightBg="#FBBF24"
      highlightColor="#1E293B"
      lastUpdated="December 2026"
      intro="This Cookies Policy explains what cookies and browser storage WexLogic uses, why we use them, and how you can customize your consent preferences at any time."
      sections={sections}
      extraContent={inventoryBlock}
    />
  )
}
