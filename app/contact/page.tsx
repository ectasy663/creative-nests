import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { ContactForm } from '@/components/wexlogic/ContactForm'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { faqData } from '@/lib/faq'
import { SITE_URL, ORG_ID, breadcrumbLd } from '@/lib/seo'

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: `${SITE_URL}/contact`,
    name: 'Contact WexLogic',
    about: { '@id': ORG_ID },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqData.map(f => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  },
  breadcrumbLd([{ name: 'Contact', path: '/contact' }]),
]

export const metadata = {
  title: 'Contact WexLogic: Get a Quote',
  description: 'Contact WexLogic on WhatsApp, phone or email, or send a 30-second brief for social media marketing, reels, Meta ads, SEO, branding or web development.',
  alternates: {
    canonical: 'https://wexlogic.com/contact'
  }
}

export default function ContactPage() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <ContactForm />

      <Footer />
    </div>
  )
}
