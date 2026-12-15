// Single source of truth for the brand facts used in metadata, structured data
// (JSON-LD) and llms.txt. Only put real, verifiable facts here.

export const SITE_URL = 'https://wexlogic.com'
export const BRAND = 'WexLogic'

export const BRAND_TAGLINE = 'Social Media Marketing & Web Development Agency'

export const BRAND_DESCRIPTION =
  'WexLogic is a creative and technology agency from Rajasthan, India, offering social media marketing, Instagram reels and event creatives, Meta ads, SEO, CGI & VFX ads, branding, and website, app, CRM and ERP development.'

export const CONTACT = {
  email: 'info@wexlogic.com',
  phone: '+91-77372-97548',
  whatsapp: 'https://wa.me/917737297548',
  region: 'Rajasthan',
  country: 'IN',
}

// Official profiles. Add every real profile here (LinkedIn, Facebook, YouTube,
// Behance, Google Business Profile, Clutch...) as soon as it exists: search
// engines and AI assistants use these links to confirm the brand is one entity.
export const SAME_AS = [
  'https://www.instagram.com/wexlogicofficial',
]

export const LOGO_URL = `${SITE_URL}/company-logo.png`

export const KEYWORDS = [
  'WexLogic',
  'Wex Logic',
  'WexLogic agency',
  'social media marketing agency',
  'social media marketing agency in Rajasthan',
  'Instagram marketing',
  'Instagram reels production',
  'event marketing creatives',
  'Meta ads agency',
  'SEO agency',
  'web development agency',
  'Next.js development',
  'app development',
  'CRM development',
  'ERP development',
  'CGI ads',
  'VFX ads',
  'branding agency',
  'logo design',
  'event planning and management',
]

// Services offered, used for the Organization's offer catalog
export const SERVICE_AREAS = [
  'Social Media Marketing',
  'Instagram Reels & Video Editing',
  'Event Creatives & Event Planning',
  'Meta (Facebook & Instagram) Ads',
  'SEO & Digital Marketing',
  'CGI & VFX Ads',
  'Branding & Logo Design',
  'Website & App Development',
  'CRM & ERP Development',
  'Instagram Automation',
]

export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: BRAND,
    alternateName: ['Wex Logic', 'WexLogic Studio'],
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: LOGO_URL },
    image: LOGO_URL,
    description: BRAND_DESCRIPTION,
    slogan: 'Where Brands Become Legends',
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: { '@type': 'PostalAddress', addressRegion: CONTACT.region, addressCountry: CONTACT.country },
    areaServed: [{ '@type': 'Country', name: 'India' }, 'Worldwide'],
    knowsAbout: SERVICE_AREAS,
    sameAs: SAME_AS,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: CONTACT.phone,
        email: CONTACT.email,
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${BRAND} services`,
      itemListElement: SERVICE_AREAS.map(name => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  }
}

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: BRAND,
    alternateName: 'Wex Logic',
    url: SITE_URL,
    description: BRAND_DESCRIPTION,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  }
}

export const absoluteUrl = (path: string) =>
  path.startsWith('http') ? path : `${SITE_URL}${encodeURI(path.startsWith('/') ? path : `/${path}`)}`

/** Parse dates like "December 10, 2026" into ISO strings; undefined if invalid. */
export function isoDate(date: string) {
  const t = Date.parse(date)
  return isNaN(t) ? undefined : new Date(t).toISOString()
}

/** Trim a description to ~155 characters on a word boundary. */
export function metaDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return clean.slice(0, clean.lastIndexOf(' ', max - 1)).replace(/[,.;:\s]+$/, '') + '…'
}
