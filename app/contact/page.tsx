import type { Metadata } from 'next'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { ContactForm } from '@/components/wexlogic/ContactForm'
import { Breadcrumbs } from '@/components/wexlogic/Breadcrumbs'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { faqData } from '@/lib/faq'
import {
  OG_IMAGE_URL,
  ORG_ID,
  SITE_URL,
  breadcrumbNode,
  faqPageNode,
  pageGraphLd,
} from '@/lib/seo'

const TITLE = 'Contact WexLogic for a Free Project Quote'
const DESCRIPTION =
  'Contact WexLogic on WhatsApp, phone, or email, or submit a 30-second brief for social media marketing, reels, Meta ads, SEO, branding, CGI, or web apps.'
const PAGE_URL = `${SITE_URL}/contact`

const structuredData = pageGraphLd([
  {
    '@type': 'ContactPage',
    '@id': `${PAGE_URL}#contact`,
    url: PAGE_URL,
    name: 'Contact WexLogic',
    description: DESCRIPTION,
    about: { '@id': ORG_ID },
  },
  faqPageNode(faqData, PAGE_URL),
  breadcrumbNode([{ name: 'Contact', path: '/contact' }], PAGE_URL),
])

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: `${TITLE} | WexLogic`,
    description: DESCRIPTION,
    url: PAGE_URL,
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

export default function ContactPage() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <main>
        <div
          style={{
            backgroundColor: '#FFD23F',
            padding: '20px 16px 0',
          }}
        >
          <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
            <Breadcrumbs items={[{ name: 'Contact' }]} />
          </div>
        </div>
        <ContactForm />
      </main>

      <Footer />
    </div>
  )
}
