import type { Metadata } from 'next'
import { LegalLayout, LegalSection } from '@/components/wexlogic/LegalLayout'
import { OG_IMAGE_URL, SITE_URL } from '@/lib/seo'

const TITLE = 'Terms & Conditions for Studio Services'
const DESCRIPTION =
  'Review WexLogic terms and conditions covering milestone-backed scopes, intellectual property transfer, mutual NDAs, and governing law in Rajasthan, India.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: `${TITLE} | WexLogic`,
    description: DESCRIPTION,
    url: `${SITE_URL}/terms`,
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

const sections: LegalSection[] = [
  {
    num: '01',
    title: 'Acceptance of Terms',
    paragraphs: [
      'By accessing https://wexlogic.com or engaging WexLogic for creative, engineering, or event production services, you agree to be bound by these Terms & Conditions and all applicable laws.',
    ],
  },
  {
    num: '02',
    title: 'Scope of Services & Milestones',
    paragraphs: [
      'WexLogic delivers CGI & VFX advertisements, Next.js web & app development, branding systems, SEO & paid ads, video editing, CRM/ERP integrations, and event planning & management.',
    ],
    bullets: [
      'Every client engagement is governed by a written milestone-backed scope, timeline, and fee schedule.',
      'Project work proceeds through staging check-ins and client approvals prior to final production launch.',
    ],
  },
  {
    num: '03',
    title: 'Intellectual Property & Ownership',
    paragraphs: [
      'All website copy, studio branding, UI layouts, and portfolio showcases displayed on wexlogic.com remain the intellectual property of WexLogic or respective client showcases.',
      'For client projects, upon full completion and settlement of agreed milestones, ownership of custom source code, design systems, and final deliverables transfers to the client as specified in the project agreement.',
    ],
  },
  {
    num: '04',
    title: 'Confidentiality & NDAs',
    paragraphs: [
      'Both parties agree to keep non-public business data, credentials, and pre-release assets confidential. Mutual Non-Disclosure Agreements (NDAs) are available prior to exchanging technical specifications.',
    ],
  },
  {
    num: '05',
    title: 'Limitation of Liability & Governing Law',
    paragraphs: [
      'WexLogic provides website content on an "as-is" basis and is not liable for indirect or consequential damages arising from third-party platform outages.',
      'These terms are governed by the applicable laws of India, with primary studio operations in Rajasthan, India. For legal inquiries, contact info@wexlogic.com.',
    ],
  },
]

export default function TermsPage() {
  return (
    <LegalLayout
      badge="STUDIO TERMS"
      titleLead="Terms &"
      titleHighlight="Conditions"
      highlightBg="#F472B6"
      highlightColor="#FFFFFF"
      lastUpdated="December 2026"
      intro="Clear, transparent terms governing your use of the WexLogic website and our milestone-backed creative and engineering engagements."
      sections={sections}
    />
  )
}
