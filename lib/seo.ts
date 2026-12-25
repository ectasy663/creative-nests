// Structured data (@graph JSON-LD) and metadata helpers powered by src/config/site.ts.
import { siteConfig } from '@/src/config/site'
import type { BlogPost, ServiceDetail, WorkProject } from './db'
import type { FAQItem } from './faq'

export const SITE_URL = siteConfig.url
export const BRAND = siteConfig.name
export const BRAND_TAGLINE = siteConfig.tagline
export const BRAND_DESCRIPTION = siteConfig.description
export const BRAND_LONG_DESCRIPTION = siteConfig.longDescription
export const CONTACT = siteConfig.contact
export const SAME_AS = [...siteConfig.sameAs]
export const LOGO_URL = siteConfig.logo.url
export const OG_IMAGE_URL = siteConfig.ogImage.url
export const KEYWORDS = [...siteConfig.keywords]
export const SERVICE_AREAS = [...siteConfig.serviceAreas]

export const ORG_ID = siteConfig.ids.organization
export const LOCAL_BUSINESS_ID = siteConfig.ids.localBusiness
export const WEBSITE_ID = siteConfig.ids.website
export const CONTENT_UPDATED_ISO = siteConfig.contentUpdatedIso

export const absoluteUrl = (path: string) =>
  path.startsWith('http') ? path : `${SITE_URL}${encodeURI(path.startsWith('/') ? path : `/${path}`)}`

/** Parse dates like "December 10, 2026" or ISO strings into ISO-8601; undefined if invalid. */
export function isoDate(date: string) {
  const t = Date.parse(date)
  return isNaN(t) ? undefined : new Date(t).toISOString()
}

/** Trim a description to 140–160 chars (default max 155) on a word boundary. */
export function metaDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const sliced = clean.slice(0, max - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  const cut = lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced
  return cut.replace(/[,.;:\s]+$/, '') + '…'
}

/** Format inner page titles so `<title>` (with ` | WexLogic`) stays within ~50–60 chars. */
export function seoTitle(title: string, maxBase = 49) {
  const clean = title.replace(/\s+/g, ' ').trim()
  if (clean.length <= maxBase) return clean
  const sliced = clean.slice(0, maxBase - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  return (lastSpace > 20 ? sliced.slice(0, lastSpace) : sliced).replace(/[,.;:\-–—\s]+$/, '')
}

// ── JSON-LD @graph Node Builders ────────────────────────────────────────────

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BRAND,
    legalName: siteConfig.legalName,
    alternateName: [...siteConfig.alternateNames],
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: LOGO_URL,
      contentUrl: LOGO_URL,
      width: siteConfig.logo.width,
      height: siteConfig.logo.height,
      caption: `${BRAND} Logo`,
    },
    image: LOGO_URL,
    description: BRAND_LONG_DESCRIPTION,
    slogan: siteConfig.slogan,
    foundingDate: siteConfig.foundingDate,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: {
      '@type': 'PostalAddress',
      ...(CONTACT.streetAddress ? { streetAddress: CONTACT.streetAddress } : {}),
      addressLocality: CONTACT.locality,
      addressRegion: CONTACT.region,
      ...(CONTACT.postalCode ? { postalCode: CONTACT.postalCode } : {}),
      addressCountry: CONTACT.country,
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'AdministrativeArea', name: CONTACT.region },
      { '@type': 'Place', name: 'Worldwide' },
    ],
    knowsAbout: SERVICE_AREAS,
    sameAs: SAME_AS,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: CONTACT.phone,
        email: CONTACT.email,
        url: `${SITE_URL}/contact`,
        areaServed: ['IN', 'Worldwide'],
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        telephone: CONTACT.phone,
        email: CONTACT.email,
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${BRAND} Services`,
      itemListElement: SERVICE_AREAS.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  }
}

export function localBusinessNode() {
  return {
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': LOCAL_BUSINESS_ID,
    name: BRAND,
    url: SITE_URL,
    image: LOGO_URL,
    logo: { '@id': `${SITE_URL}/#logo` },
    description: BRAND_DESCRIPTION,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    priceRange: CONTACT.priceRange,
    parentOrganization: { '@id': ORG_ID },
    address: {
      '@type': 'PostalAddress',
      ...(CONTACT.streetAddress ? { streetAddress: CONTACT.streetAddress } : {}),
      addressLocality: CONTACT.locality,
      addressRegion: CONTACT.region,
      ...(CONTACT.postalCode ? { postalCode: CONTACT.postalCode } : {}),
      addressCountry: CONTACT.country,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: CONTACT.region },
      { '@type': 'Country', name: 'India' },
      'Worldwide',
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '20:00',
      },
    ],
    sameAs: SAME_AS,
  }
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: BRAND,
    alternateName: [...siteConfig.alternateNames],
    url: SITE_URL,
    description: BRAND_DESCRIPTION,
    publisher: { '@id': ORG_ID },
    inLanguage: siteConfig.language,
  }
}

export function rootGraphLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [organizationNode(), localBusinessNode(), websiteNode()],
  }
}

export function pageGraphLd(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  }
}

export function breadcrumbNode(items: { name: string; path: string }[], idPrefix?: string) {
  return {
    '@type': 'BreadcrumbList',
    ...(idPrefix ? { '@id': `${idPrefix}#breadcrumb` } : {}),
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    ...breadcrumbNode(items),
  }
}

export function faqPageNode(faqs: FAQItem[], pageUrl?: string) {
  return {
    '@type': 'FAQPage',
    ...(pageUrl ? { '@id': `${pageUrl}#faq` } : {}),
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  }
}

function parseInrAmount(rawPrice: string): number | undefined {
  const match = rawPrice.replace(/,/g, '').match(/(\d+(?:\.\d+)?)\s*(k|l)?/i)
  if (!match) return undefined
  const num = parseFloat(match[1])
  if (isNaN(num)) return undefined
  const suffix = (match[2] || '').toLowerCase()
  if (suffix === 'k') return Math.round(num * 1000)
  if (suffix === 'l') return Math.round(num * 100000)
  return Math.round(num)
}

export function serviceNode(service: ServiceDetail, serviceUrl: string) {
  return {
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.desc,
    url: serviceUrl,
    image: service.image?.startsWith('/') ? absoluteUrl(service.image) : service.image || OG_IMAGE_URL,
    provider: { '@id': ORG_ID },
    areaServed: [{ '@type': 'Country', name: 'India' }, 'Worldwide'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} Deliverables`,
      itemListElement: service.features.map((feat) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: feat },
      })),
    },
    offers: service.pricing.map((tier) => {
      const numericPrice = parseInrAmount(tier.price)
      return {
        '@type': 'Offer',
        name: tier.name,
        description: tier.features.join(', '),
        priceCurrency: 'INR',
        ...(numericPrice ? { price: numericPrice } : {}),
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}/contact`,
      }
    }),
  }
}

export function collectionPageNode(
  name: string,
  url: string,
  description: string,
  items: { name: string; path: string }[]
) {
  return {
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    name,
    description,
    url,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        url: `${SITE_URL}${item.path}`,
      })),
    },
  }
}

export function creativeWorkNode(project: WorkProject, projectUrl: string) {
  return {
    '@type': 'CreativeWork',
    '@id': `${projectUrl}#work`,
    name: project.title,
    description: project.desc,
    abstract: project.about,
    url: projectUrl,
    genre: project.category,
    keywords: project.tags.join(', '),
    image: project.image ? absoluteUrl(project.image) : OG_IMAGE_URL,
    creator: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
  }
}

export function blogPostingNode(post: BlogPost, postUrl: string) {
  return {
    '@type': 'BlogPosting',
    '@id': `${postUrl}#article`,
    mainEntityOfPage: postUrl,
    url: postUrl,
    headline: post.title,
    description: post.excerpt,
    articleSection: post.category,
    datePublished: isoDate(post.date),
    dateModified: isoDate(post.date),
    image: post.coverImage ? [absoluteUrl(post.coverImage)] : [OG_IMAGE_URL],
    wordCount: post.content.split(/\s+/).length,
    inLanguage: siteConfig.language,
    author:
      post.author.name === 'WexLogic Studio'
        ? { '@id': ORG_ID }
        : { '@type': 'Person', name: post.author.name, jobTitle: post.author.role },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
  }
}

export function articleNode(params: {
  url: string
  headline: string
  description: string
  section: string
  datePublished: string
  dateModified?: string
  image?: string
  authorName?: string
  wordCount?: number
  aboutName?: string
}) {
  return {
    '@type': 'Article',
    '@id': `${params.url}#article`,
    mainEntityOfPage: params.url,
    url: params.url,
    headline: params.headline,
    description: params.description,
    articleSection: params.section,
    datePublished: isoDate(params.datePublished) || params.datePublished,
    dateModified: isoDate(params.dateModified || params.datePublished) || params.datePublished,
    image: [params.image ? absoluteUrl(params.image) : OG_IMAGE_URL],
    ...(params.wordCount ? { wordCount: params.wordCount } : {}),
    ...(params.aboutName ? { about: { '@type': 'Thing', name: params.aboutName } } : { about: { '@id': ORG_ID } }),
    inLanguage: siteConfig.language,
    author:
      !params.authorName || params.authorName === 'WexLogic' || params.authorName === 'WexLogic Studio'
        ? { '@id': ORG_ID }
        : { '@type': 'Person', name: params.authorName },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
  }
}
