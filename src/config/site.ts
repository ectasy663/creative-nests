// Single source of truth for WexLogic brand, entity, contact, sameAs, and verification configuration.

export const siteConfig = {
  name: 'WexLogic',
  legalName: 'WexLogic',
  alternateNames: ['Wexlogic', 'Wex Logic', 'WexLogic Studio', 'WexLogic Digital Studio'],
  url: 'https://wexlogic.com',
  tagline: 'Social Media Marketing & Web Development Agency',
  slogan: 'Where Brands Become Legends',
  foundingDate: '2026',
  language: 'en-IN',
  locale: 'en_IN',
  category: 'Marketing & Technology',
  // 154 chars — fits cleanly inside 140–160 char meta description limits
  description:
    'Wexlogic is a Rajasthan-based digital marketing and web engineering agency delivering CGI ads, reels, Meta ads, SEO, branding, Next.js apps, CRMs & events.',
  longDescription:
    'WexLogic (Wexlogic) is a creative technology and digital marketing agency headquartered in Rajasthan, India, serving startups, D2C brands, colleges, event organizers, and enterprises across India and worldwide. Core verticals include IT Solutions & Web/CRM/ERP Engineering, Digital Marketing & CGI/VFX Production, and Grand-Scale Event Planning & Management.',

  logo: {
    path: '/company-logo.png',
    url: 'https://wexlogic.com/company-logo.png',
    width: 1869,
    height: 1561,
  },
  ogImage: {
    path: '/opengraph-image',
    url: 'https://wexlogic.com/opengraph-image',
    width: 1200,
    height: 630,
  },

  coreCategories: [
    'IT Solutions & Custom Software Development',
    'Digital Marketing, CGI/VFX & Performance Growth',
    'Event Planning, Stage Production & Management',
  ],

  serviceAreas: [
    'IT Solutions & Next.js Web Engineering',
    'Custom CRM & Enterprise ERP Development',
    'CGI & VFX Advertisements',
    'Digital Marketing & Technical SEO',
    'Meta (Facebook & Instagram) Paid Ads',
    'Instagram Reels & Short-Form Video Editing',
    'Branding & Visual Identity Systems',
    'Event Planning & Mega Festival Production',
    'Instagram Growth Automation',
  ],

  keywords: [
    'WexLogic',
    'Wexlogic',
    'Wex Logic',
    'WexLogic agency',
    'IT solutions agency Rajasthan',
    'Next.js web development agency India',
    'custom CRM ERP development',
    'digital marketing agency Rajasthan',
    'CGI VFX ads agency India',
    'Instagram reels production',
    'Meta ads agency',
    'technical SEO agency',
    'branding agency',
    'event planning and management Rajasthan',
  ],

  contact: {
    email: 'info@wexlogic.com',
    phone: '+91-77372-97548',
    phoneDisplay: '+91 77372 97548',
    whatsapp: 'https://wa.me/917737297548',
    // PLACEHOLDER: Fill in streetAddress, exact city locality, and postalCode when ready
    streetAddress: '',
    locality: 'Rajasthan',
    region: 'Rajasthan',
    postalCode: '',
    country: 'IN',
    servedAreas: ['Rajasthan', 'India', 'Worldwide'],
    priceRange: '₹₹–₹₹₹',
  },

  // Official profiles for Entity Reconciliation (sameAs).
  // PLACEHOLDER: Replace placeholder profile URLs with your exact live handles once created.
  sameAs: [
    'https://www.instagram.com/wexlogicofficial',
    'https://www.linkedin.com/company/wexlogic', // PLACEHOLDER: LinkedIn Company Page
    'https://github.com/wexlogic', // PLACEHOLDER: GitHub Organization
    'https://www.crunchbase.com/organization/wexlogic', // PLACEHOLDER: Crunchbase Profile
    'https://clutch.co/profile/wexlogic', // PLACEHOLDER: Clutch Agency Profile
    'https://g.page/r/wexlogic-placeholder', // PLACEHOLDER: Google Business Profile share link
    'https://www.youtube.com/@wexlogicofficial', // PLACEHOLDER: YouTube Channel
  ],

  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    bing: process.env.BING_SITE_VERIFICATION || process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
  },

  indexNow: {
    endpoint: 'https://api.indexnow.org/indexnow',
    // Used by scripts/ping-indexnow.ts & /api/indexnow-key verification endpoint
    keyEnvVar: 'INDEXNOW_KEY',
  },

  ids: {
    organization: 'https://wexlogic.com/#organization',
    localBusiness: 'https://wexlogic.com/#localbusiness',
    website: 'https://wexlogic.com/#website',
  },

  contentUpdatedIso: '2026-12-15T00:00:00.000Z',
} as const

export type SiteConfig = typeof siteConfig
