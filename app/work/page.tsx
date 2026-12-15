import { JsonLd } from '@/components/wexlogic/JsonLd'
import { SITE_URL, breadcrumbLd } from '@/lib/seo'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { WorkSection } from '@/components/wexlogic/WorkSection'
import { CTABanner } from '@/components/wexlogic/CTABanner'
import { getProjects } from '@/lib/db'

export const metadata = {
  title: 'Portfolio: Reels, Social Media Creatives & Web Projects',
  description: 'WexLogic portfolio: Instagram reels, social media and event creatives, Garba Mega Utsav Fusion 3.0, CGI ads, branding, Meta ads, websites and CRMs.',
  alternates: {
    canonical: 'https://wexlogic.com/work'
  }
}

export default function WorkPage() {
  const listItems = getProjects().map(p => ({ name: p.title, path: `/work/${p.slug}` }))
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'WexLogic Work',
      url: `${SITE_URL}/work`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: listItems.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, url: `${SITE_URL}${item.path}` })),
      },
    },
    breadcrumbLd([{ name: 'Work', path: '/work' }]),
  ]
  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <WorkSection projects={getProjects()} isFirstSection={true} />

      <CTABanner
        primaryLabel="Book Free Call"
        primaryHref="/contact"
        secondaryLabel="View Services"
        secondaryHref="/services"
      />

      <Footer />
    </div>
  )
}
