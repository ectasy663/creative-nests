'use client'

import { QuickBrief } from './QuickBrief'
import { FAQSection } from './FAQSection'
import { faqData } from '@/lib/faq'

export function ContactForm() {
  return (
    <>
      {/* QUICK BRIEF: tap-to-choose contact form */}
      <QuickBrief />

      {/* FAQ SECTION (all answers rendered in SSR DOM to match FAQPage JSON-LD) */}
      <FAQSection
        faqs={faqData}
        titleLead="Frequently Asked"
        titleHighlight="Questions"
        badge="CLEAR ANSWERS"
        defaultOpenIndex={0}
        backgroundColor="transparent"
        borderBottom={false}
      />
    </>
  )
}
