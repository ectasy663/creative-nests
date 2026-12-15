import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you requested could not be found on WexLogic.',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '64px 16px',
        }}
      >
        <div
          className="sticker-card"
          style={{
            maxWidth: '580px',
            width: '100%',
            padding: '44px 32px',
            textAlign: 'center',
            backgroundColor: '#FFFFFF',
            border: '3px solid #1E293B',
            borderRadius: '24px',
            boxShadow: '8px 8px 0px #1E293B',
          }}
        >
          <span className="badge-pill badge-yellow" style={{ marginBottom: '18px' }}>
            404 ERROR
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-outfit), system-ui, sans-serif',
              fontSize: 'clamp(34px, 5vw, 52px)',
              fontWeight: 900,
              color: '#1E293B',
              marginBottom: '12px',
              lineHeight: 1.1,
            }}
          >
            Page Not Found
          </h1>
          <p style={{ fontSize: '15.5px', lineHeight: 1.65, color: '#475569', marginBottom: '28px', fontWeight: 500 }}>
            The link you followed may have moved or been updated. Explore our services, portfolio case studies, or get in touch with our team.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="candy-btn-primary">
              <span>Back to Home</span>
              <ArrowRight size={15} strokeWidth={2.5} />
            </Link>
            <Link href="/services" className="candy-btn-secondary">
              <span>View Services</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
