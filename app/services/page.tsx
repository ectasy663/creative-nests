import { JsonLd } from '@/components/wexlogic/JsonLd'
import { SITE_URL, breadcrumbLd } from '@/lib/seo'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { ServicesSection } from '@/components/wexlogic/ServicesSection'
import { CTABanner } from '@/components/wexlogic/CTABanner'
import { ProcessSection } from '@/components/wexlogic/ProcessSection'
import { getServices } from '@/lib/db'

export const metadata = {
  title: 'Services: Social Media Marketing, Ads, SEO & Development',
  description: 'WexLogic services: social media marketing, reels, Meta ads, SEO, CGI & VFX ads, branding, event planning, and website, app, CRM and ERP development.',
  alternates: {
    canonical: 'https://wexlogic.com/services'
  }
}

export default function ServicesPage() {
  const listItems = getServices().map(s => ({ name: s.title, path: `/services/${s.slug}` }))
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'WexLogic Services',
      url: `${SITE_URL}/services`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: listItems.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, url: `${SITE_URL}${item.path}` })),
      },
    },
    breadcrumbLd([{ name: 'Services', path: '/services' }]),
  ]
  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <ServicesSection services={getServices()} isFirstSection={true} />

      <ProcessSection />

      <CTABanner
        primaryLabel="Book Free Call"
        primaryHref="/contact"
        secondaryLabel="View Portfolio"
        secondaryHref="/work"
      />

      <Footer />
    </div>
  )
}
