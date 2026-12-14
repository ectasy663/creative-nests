import { LegalLayout, LegalSection } from '@/components/wexlogic/LegalLayout'

export const metadata = {
  title: 'Privacy Policy — WexLogic',
  description: 'How WexLogic collects, uses, and protects your personal and project inquiry information.',
  alternates: {
    canonical: 'https://wexlogic.com/privacy-policy',
  },
}

const sections: LegalSection[] = [
  {
    num: '01',
    title: 'Information We Collect',
    paragraphs: [
      'When you interact with WexLogic (https://wexlogic.com) or submit a project inquiry through our Contact page, we collect only the information necessary to respond to your request and deliver studio services.',
    ],
    bullets: [
      'Contact details you submit directly: name, email address, project subject, and brief/message.',
      'Direct communication details when you contact us via email (info@wexlogic.com) or WhatsApp (+91 77372 97548).',
      'Privacy-friendly aggregated usage metrics (such as page views and performance telemetry via Vercel Analytics) without selling personal profiles.',
    ],
  },
  {
    num: '02',
    title: 'How We Use Your Information',
    paragraphs: [
      'We use your submitted information strictly to evaluate project scope, prepare proposals, communicate during active engagements, and improve website reliability.',
    ],
    bullets: [
      'Responding to project inquiries, CGI/VFX briefs, web engineering requests, and consultation bookings within 12 hours.',
      'Drafting milestone-backed scopes, Non-Disclosure Agreements (NDAs), and staging environment access.',
      'Maintaining security, preventing spam/abuse on our contact endpoints, and ensuring fast site performance.',
    ],
  },
  {
    num: '03',
    title: 'Data Sharing & Confidentiality',
    paragraphs: [
      'WexLogic never sells, rents, or trades your personal data or project assets to third parties. Client briefs, brand guidelines, source code, and 3D assets remain strictly confidential.',
      'We only use essential infrastructure providers (such as hosting and analytics) under standard security safeguards, or disclose data if required by applicable law.',
    ],
  },
  {
    num: '04',
    title: 'Data Retention & Security',
    paragraphs: [
      'Inquiry submissions and project records are retained only as long as needed for active business communication, legal compliance, or ongoing client support.',
      'We protect intellectual property and client telemetry using encrypted connections (HTTPS), access-controlled repositories, and NDA-backed workflows.',
    ],
  },
  {
    num: '05',
    title: 'Your Rights & Contact',
    paragraphs: [
      'You may request access to, correction of, or deletion of your personal contact details at any time by emailing info@wexlogic.com or messaging us on WhatsApp at +91 77372 97548.',
    ],
  },
]

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      badge="LEGAL & PRIVACY"
      titleLead="Privacy"
      titleHighlight="Policy"
      highlightBg="#34D399"
      highlightColor="#1E293B"
      lastUpdated="December 2026"
      intro="At WexLogic, we respect your privacy and protect every project brief, personal contact detail, and digital asset you share with our studio."
      sections={sections}
    />
  )
}
