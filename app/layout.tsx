import type { Metadata, Viewport } from 'next'
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google'
import { DirectCallWidget } from '@/components/wexlogic/DirectCallWidget'
import { CookieConsent } from '@/components/wexlogic/CookieConsent'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { siteConfig } from '@/src/config/site'
import {
  SITE_URL,
  BRAND,
  BRAND_TAGLINE,
  BRAND_DESCRIPTION,
  KEYWORDS,
  OG_IMAGE_URL,
  rootGraphLd,
} from '@/lib/seo'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND} | ${BRAND_TAGLINE}`,
    template: '%s | WexLogic',
  },
  description: BRAND_DESCRIPTION,
  applicationName: BRAND,
  keywords: KEYWORDS,
  authors: [{ name: BRAND, url: SITE_URL }],
  creator: BRAND,
  publisher: BRAND,
  category: 'Marketing & Technology',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/company-logo.png',
    apple: '/company-logo.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: `${BRAND} | ${BRAND_TAGLINE}`,
    description: BRAND_DESCRIPTION,
    url: SITE_URL,
    siteName: BRAND,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: `${BRAND} — ${BRAND_TAGLINE}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND} | ${BRAND_TAGLINE}`,
    description: BRAND_DESCRIPTION,
    images: [OG_IMAGE_URL],
  },
  // Set GOOGLE_SITE_VERIFICATION and BING_SITE_VERIFICATION in .env
  verification: {
    google: siteConfig.verification.google,
    other: siteConfig.verification.bing
      ? { 'msvalidate.01': siteConfig.verification.bing }
      : undefined,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFFDF5',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-IN"
      className={`${outfit.variable} ${plusJakartaSans.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        className="antialiased text-[#1E293B] bg-[#FFFDF5] selection:bg-[#F472B6] selection:text-white min-h-screen"
        style={{ fontFamily: 'var(--font-plus-jakarta), system-ui, sans-serif' }}
      >
        <div className="fixed inset-0 pointer-events-none bg-dot-pattern opacity-60 z-[-1]" aria-hidden="true" />
        <JsonLd data={rootGraphLd()} />
        {children}
        <DirectCallWidget />
        <CookieConsent />
      </body>
    </html>
  )
}
