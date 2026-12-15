// High-intent pillar vertical service definitions for /services/[slug].
import type { ServiceDetail } from '@/lib/db'
import type { DirectAnswerBlock, FAQItem } from '@/lib/faq'

export interface PillarService extends ServiceDetail {
  seoTitle: string
  seoDescription: string
  directAnswer: DirectAnswerBlock
  stack: string[]
  subServiceSlugs: string[]
  relatedCaseStudySlugs: string[]
  faqs: FAQItem[]
}

export const PILLAR_SERVICES: PillarService[] = [
  {
    num: 'P1',
    slug: 'it-solutions',
    title: 'IT Solutions & Software Engineering',
    subtitle: 'Full-stack Next.js platforms, custom CRMs, enterprise ERPs, and AI workflow automation.',
    seoTitle: 'IT Solutions & Custom Web/CRM Development',
    seoDescription:
      'WexLogic engineers fast Next.js web applications, custom CRM pipelines, enterprise ERPs, and AI workflow automations for startups and SMEs in India.',
    desc: 'WexLogic builds production web applications, bespoke CRM dashboards, and multi-tenant ERP platforms engineered for sub-second Core Web Vitals, clean API integrations, and zero per-seat SaaS bloat.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '/videos/Web_app_development_showcase_202607051935_gwr_video_mvp.mp4',
    directAnswer: {
      question: 'What IT solutions and custom software does WexLogic build?',
      answer:
        'WexLogic engineers SEO-ready Next.js websites, SaaS web apps, bespoke CRM lead pipelines, multi-tenant ERP systems, and AI/Instagram workflow automations for startups, colleges, and enterprises across India and globally. Every build uses TypeScript, React, and PostgreSQL/Prisma with milestone-based delivery and 100% source-code ownership.',
    },
    features: [
      'Next.js App Router Web Apps & High-Converting Storefronts',
      'Custom CRM Pipelines with WhatsApp & Email Webhook Triggers',
      'Enterprise ERP Portals (Inventory, Procurement, Finance & HR)',
      'College Timetable Automation & RAG-Based AI Knowledge Vaults',
    ],
    process: [
      'Technical Infrastructure & Workflow Audit',
      'Database Schema, API & UI/UX Blueprinting',
      'Agile TypeScript / Next.js Milestone Sprints',
      'Security, Core Web Vitals & Zero-Downtime Launch',
    ],
    stack: [
      'Next.js 16 (App Router)',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'PostgreSQL',
      'Prisma ORM',
      'HubSpot & Salesforce APIs',
      'WhatsApp Business Webhooks',
    ],
    pricing: [
      {
        name: 'Launch Website / CRM Integration',
        price: '₹45k – ₹89k',
        features: [
          '5-Page Next.js Site or HubSpot/Salesforce Sync',
          'Technical SEO & Schema.org Setup',
          'WhatsApp & Email Lead Webhooks',
          '1 Month Post-Launch Support',
        ],
      },
      {
        name: 'Bespoke CRM / ERP / SaaS',
        price: '₹140k – ₹280k',
        features: [
          'Custom Multi-Tenant PostgreSQL Architecture',
          'Role-Based Access & Live Analytics',
          'Inventory, Ledger, or Pipeline Automation',
          '1–3 Months Dedicated Support',
        ],
      },
    ],
    subServiceSlugs: ['web-app-dev', 'crm-systems', 'erp-solutions'],
    relatedCaseStudySlugs: ['it-enterprise-crm-nextjs-rebuild'],
    faqs: [
      {
        question: 'What technology stack does WexLogic use for IT and software projects?',
        answer:
          'We build with Next.js App Router, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Prisma ORM, pairing fast server-side rendering with reliable relational data models.',
      },
      {
        question: 'How long does it take to build a custom website, CRM, or ERP?',
        answer:
          'CRM webhook integrations take around 2 weeks, SEO-ready launch websites take 2 to 4 weeks, and bespoke SaaS, CRM, or ERP platforms ship in 4 to 10 weeks across staged milestones.',
      },
      {
        question: 'Do we receive full ownership of the codebase and database?',
        answer:
          'Yes. Once final milestones are approved, WexLogic transfers 100% ownership of the Git repository, source code, database schemas, and deployment configuration to your organization.',
      },
    ],
    numColor: '#8B5CF6',
    bar: 'linear-gradient(135deg, #8B5CF6, #06b6d4)',
  },
  {
    num: 'P2',
    slug: 'digital-marketing',
    title: 'Digital Marketing & CGI Growth',
    subtitle: 'CGI & VFX ads, vertical Instagram reels, Meta paid acquisition, technical SEO & branding.',
    seoTitle: 'Digital Marketing, CGI Ads & SEO Agency',
    seoDescription:
      'Scale organic and paid acquisition with WexLogic: 3D CGI & VFX ads, vertical Instagram reels, Meta Ads, technical SEO, and brand identity systems.',
    desc: 'WexLogic pairs scroll-stopping 3D CGI commercials and vertical reels with full-funnel Meta Ads, technical SEO, and high-contrast branding so every impression drives measurable pipeline and sales.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '/videos/CGI_VFX_showcase_luxury_car_202607051948_gwr_video_mvp.mp4',
    directAnswer: {
      question: 'How does WexLogic drive measurable growth through digital marketing?',
      answer:
        'WexLogic combines in-house 3D CGI & VFX ad production, vertical-first Instagram reels, Meta Pixel/CAPI paid acquisition, and codebase-level technical SEO with Schema.org & GEO optimization. Designed for D2C brands, local businesses, and event organizers across India, campaigns launch in 10–14 days starting from ₹25,000.',
    },
    features: [
      'Photorealistic 3D CGI & VFX Social Video Campaigns',
      'Vertical-First (9:16) Instagram Reels & Retention Editing',
      'Full-Funnel Meta (Facebook & Instagram) & Google Paid Ads',
      'Technical SEO, Local SEO & AI Search (AEO/GEO) Optimization',
    ],
    process: [
      'Funnel, Creative & Technical SEO Audit',
      'Storyboarding, Keyword Mapping & Offer Positioning',
      'In-House CGI, Reels & Ad Creative Production',
      'Weekly A/B Scaling, Ranking & ROAS Reporting',
    ],
    stack: [
      'Blender / 3D CGI & VFX Pipelines',
      'Meta Ads Manager & Conversions API',
      'Google Search Console & Bing Webmaster',
      'Schema.org JSON-LD & llms.txt',
      'Premiere Pro / After Effects',
      'Instagram Growth Automation',
    ],
    pricing: [
      {
        name: 'Content & SEO Kickstart',
        price: '₹25k – ₹35k',
        features: [
          '10 Vertical Reels Bundle (₹25k) or SEO Kickstart (₹29k/mo)',
          'Essential Brand Identity Option (₹35k)',
          'Technical On-Page & Local SEO Setup',
          'Monthly Performance Reporting',
        ],
      },
      {
        name: 'CGI + Paid Scale Tier',
        price: '₹49k – ₹120k',
        features: [
          '1–3 Photorealistic CGI/VFX Ads (1080p/4K)',
          'Full-Funnel Meta Ads Management (₹40k–₹90k/mo)',
          'A/B Creative Testing & Pixel/CAPI Tracking',
          'Weekly Sync Calls & Dedicated Lead',
        ],
      },
    ],
    subServiceSlugs: ['cgi-vfx-ads', 'seo-marketing', 'paid-ads-meta', 'video-editing', 'branding-logo'],
    relatedCaseStudySlugs: ['digital-marketing-cgi-meta-seo-growth'],
    faqs: [
      {
        question: 'Can WexLogic handle both ad creative production and Meta Ads media buying?',
        answer:
          'Yes. We produce 3D CGI hooks, vertical reels, and high-contrast poster creatives in-house alongside Meta Pixel/CAPI setup and daily bid scaling, preventing creative fatigue.',
      },
      {
        question: 'Do your SEO services cover Google AI Overviews, ChatGPT Search, and Perplexity?',
        answer:
          'Yes. Alongside technical crawlability and commercial keyword targeting, we implement interconnected JSON-LD graphs, FAQPage schemas, and llms.txt files built for AI citation.',
      },
      {
        question: 'What is the turnaround time for a CGI ad or reels package?',
        answer:
          'A 15-second CGI campaign takes 10 to 14 days from storyboarding to final render, while 10-reel short-form editing bundles typically turn around within 5 to 7 business days.',
      },
    ],
    numColor: '#F472B6',
    bar: 'linear-gradient(135deg, #F472B6, #FBBF24)',
  },
  {
    num: 'P3',
    slug: 'event-management',
    title: 'Event Management & Mega Production',
    subtitle: 'End-to-end cultural festivals, concerts, corporate summits, LED staging & ticket marketing.',
    seoTitle: 'Event Management & Festival Production',
    seoDescription:
      'WexLogic delivers end-to-end event management in Rajasthan & India: 360-degree LED staging, sound arrays, artist booking, crowd flow & ticket campaigns.',
    desc: 'From 15,000+ attendee Navratri festivals like Garba Mega Utsav Fusion 3.0 to corporate summits and college concerts, WexLogic handles stage architecture, sound/lighting engineering, artist logistics, and phased ticket marketing.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    videoUrl: '',
    directAnswer: {
      question: 'What does WexLogic deliver for event management and festival production?',
      answer:
        'WexLogic provides turnkey event production and ticket marketing across Rajasthan and India, combining 360-degree LED stage design, D&B sound arrays, celebrity/artist coordination, QR access checkpoints, and phased digital campaigns (teasers, artist reels, stall/sponsor kits, and Meta ticket ads). Packages start at ₹99,000+ for single events and ₹2,49,000+ for mega festivals.',
    },
    features: [
      '360-Degree Stage, Truss & High-Brightness LED Wall Production',
      'Celebrity, Singer, DJ & Live Band Coordination',
      'D&B Audio Engineering, Intelligent Lighting & Laser Shows',
      'Phased Event Marketing, Stall/Sponsor Kits & QR Ticketing Flow',
    ],
    process: [
      'Event Blueprint, 3D Stage Visuals & Venue Audit',
      'Vendor Logistics, Licensing & Phased Campaign Rollout',
      'On-Ground Technical Rigging, Sound & Lighting Check',
      'Live Show Direction, Crowd Safety & Post-Event Recap',
    ],
    stack: [
      '360-Degree LED & Truss Rigging',
      'D&B Line Array Sound Systems',
      'DMX Intelligent Lighting & Lasers',
      'QR-Coded Entry & Stall Checkpoints',
      'Phased Poster & 9:16 Reel Systems',
      'Geo-Targeted Meta Ticket Ads',
    ],
    pricing: [
      {
        name: 'Single Event Production',
        price: '₹99k+',
        features: [
          'Stage & Truss Architecture',
          'Pro Sound & Lighting Engineering',
          'Live Show Control & Cueing',
          'On-Ground Event Direction',
        ],
      },
      {
        name: 'Mega Festival Execution',
        price: '₹249k+',
        features: [
          'End-to-End Multi-Day Production & Staging',
          'Celebrity & Artist Management',
          'Crowd Safety & QR Access Systems',
          'Drone Coverage & Phased Social Campaign',
        ],
      },
    ],
    subServiceSlugs: ['event-planning-management', 'video-editing', 'paid-ads-meta', 'branding-logo'],
    relatedCaseStudySlugs: ['event-management-garba-mega-utsav-scale'],
    faqs: [
      {
        question: 'What crowd sizes and event formats does WexLogic manage?',
        answer:
          'We manage cultural festivals (such as Garba Mega Utsav Fusion 3.0 with 15,000+ attendees), college fests, live DJ concerts, and corporate summits across Rajasthan and India.',
      },
      {
        question: 'Do you handle ticket-selling creatives, artist reels, and sponsor decks too?',
        answer:
          'Yes. Unlike pure AV vendors, WexLogic designs the entire phased creative rollout—teaser reels, lineup reveals, early-bird/phase ticket posters, food/retail stall promos, and geo-targeted Meta ads.',
      },
      {
        question: 'How far in advance should organizers book WexLogic for a festival or concert?',
        answer:
          'We recommend starting 4 to 8 weeks ahead of event dates so venue rigging, artist schedules, sponsor/stall sales, and phased teaser-to-sold-out digital campaigns align cleanly.',
      },
    ],
    numColor: '#EC4899',
    bar: 'linear-gradient(135deg, #EC4899, #F59E0B)',
  },
]

export function getPillars(): PillarService[] {
  return PILLAR_SERVICES
}

export function getPillarBySlug(slug: string): PillarService | undefined {
  return PILLAR_SERVICES.find((p) => p.slug === slug)
}
