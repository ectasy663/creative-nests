import type { Metadata } from 'next'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { Breadcrumbs } from '@/components/wexlogic/Breadcrumbs'
import { WorkSection } from '@/components/wexlogic/WorkSection'
import { CTABanner } from '@/components/wexlogic/CTABanner'
import { getProjects } from '@/lib/db'
import {
  OG_IMAGE_URL,
  SITE_URL,
  breadcrumbNode,
  collectionPageNode,
  pageGraphLd,
} from '@/lib/seo'

const TITLE = 'Portfolio: Reels, CGI Ads & Web Projects'
const DESCRIPTION =
  'WexLogic portfolio: Instagram reels, Garba Mega Utsav Fusion 3.0 event production, CGI & VFX ads, branding, Meta ads, Next.js apps, and custom CRM/ERP.'
const PAGE_URL = `${SITE_URL}/work`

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

export default function WorkPage() {
  const projects = getProjects()
  const listItems = projects.map((p) => ({ name: p.title, path: `/work/${p.slug}` }))
  const structuredData = pageGraphLd([
    collectionPageNode('WexLogic Portfolio', PAGE_URL, DESCRIPTION, listItems),
    breadcrumbNode([{ name: 'Work', path: '/work' }], PAGE_URL),
  ])

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <main>
        <div
          style={{
            maxWidth: '1560px',
            margin: '0 auto',
            padding: '24px 22px 0',
            boxSizing: 'border-box',
          }}
        >
          <Breadcrumbs items={[{ name: 'Work' }]} />
        </div>

        <WorkSection projects={projects} isFirstSection={true} />

        <CTABanner
          primaryLabel="Book Free Call"
          primaryHref="/contact"
          secondaryLabel="View Services"
          secondaryHref="/services"
        />
      </main>

      <Footer />
    </div>
  )
}
