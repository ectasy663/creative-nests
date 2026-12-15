import type { Metadata, Viewport } from 'next'
import { DirectCallWidget } from '@/components/wexlogic/DirectCallWidget'
import { CookieConsent } from '@/components/wexlogic/CookieConsent'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { SITE_URL, BRAND, BRAND_TAGLINE, BRAND_DESCRIPTION, KEYWORDS, organizationLd, websiteLd } from '@/lib/seo'
import './globals.css'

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
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    title: `${BRAND} | ${BRAND_TAGLINE}`,
    description: BRAND_DESCRIPTION,
    url: SITE_URL,
    siteName: BRAND,
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND} | ${BRAND_TAGLINE}`,
    description: BRAND_DESCRIPTION,
  },
  // Paste the codes from Google Search Console / Bing Webmaster Tools into .env
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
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
    <html lang="en-IN" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/company-logo.png" />
        <link rel="apple-touch-icon" href="/company-logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased text-[#1E293B] bg-[#FFFDF5] selection:bg-[#F472B6] selection:text-white min-h-screen"
        style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
      >
        <div className="fixed inset-0 pointer-events-none bg-dot-pattern opacity-60 z-[-1]" aria-hidden="true" />
        <JsonLd data={[organizationLd(), websiteLd()]} />
        {children}
        <DirectCallWidget />
        <CookieConsent />
      </body>
    </html>
  )
}
