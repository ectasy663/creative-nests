// Structured, LLM-citable Case Studies (Problem -> Solution -> Measurable Result) grounded in WexLogic portfolio deliverables.

export interface CaseStudyOutcome {
  label: string
  value: string
  context: string
}

export interface CaseStudy {
  slug: string
  title: string
  seoTitle: string
  seoDescription: string
  vertical: 'IT Solutions' | 'Digital Marketing' | 'Event Management'
  pillarSlug: string
  client: string
  location: string
  timeline: string
  publishedAt: string
  image: string
  summary: string
  keyOutcomes: CaseStudyOutcome[]
  problem: string
  solution: string
  measurableResults: string[]
  stack: string[]
  relatedWorkSlug: string
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'it-enterprise-crm-nextjs-rebuild',
    title: 'Unified Enterprise CRM & Next.js Operations Portal',
    seoTitle: 'Enterprise CRM & Next.js Case Study',
    seoDescription:
      'How WexLogic built a unified 7-module Next.js CRM and operations portal covering sales pipelines, vendor procurement, finance, and analytics.',
    vertical: 'IT Solutions',
    pillarSlug: 'it-solutions',
    client: 'Enterprise CRM Platform (WexLogic Flagship Build)',
    location: 'Rajasthan, India',
    timeline: '4–8 Week Milestone Delivery',
    publishedAt: '2026-12-01',
    image: '/CRM/crm1.webp',
    summary:
      'WexLogic engineered a custom Next.js and PostgreSQL CRM & operations hub uniting 7 core modules—executive overview, sales & pipeline, projects & operations, vendors & procurement, finance & accounts, live analytics, and role-based administration.',
    keyOutcomes: [
      {
        label: 'Operational Modules',
        value: '7 Unified Hubs',
        context: 'Sales, projects, vendors, procurement, finance, analytics & admin',
      },
      {
        label: 'Recurring Seat Licenses',
        value: 'Zero Per-User Fees',
        context: 'Client-owned custom codebase replacing per-seat SaaS subscriptions',
      },
      {
        label: 'Core Architecture',
        value: 'Next.js + PostgreSQL',
        context: 'Server-rendered App Router dashboards backed by Prisma ORM',
      },
      {
        label: 'Automated Lead Alerts',
        value: 'WhatsApp + Email',
        context: 'Webhook-driven lead capture & follow-up triggers',
      },
    ],
    problem:
      'Sales teams, vendor procurement coordinators, project managers, and finance staff operated across disconnected spreadsheets and siloed tools—causing manual handoff delays, inconsistent lead tracking, and fragmented operational reporting.',
    solution:
      'WexLogic audited the end-to-end operational lifecycle and engineered a unified modular CRM using Next.js, TypeScript, and PostgreSQL/Prisma. The system connects sales pipelines, vendor procurement, project execution, financial accounts, and live analytics under role-based access control.',
    measurableResults: [
      'Consolidated 7 operational departments into one role-based web dashboard.',
      'Eliminated recurring per-seat SaaS license fees with 100% source-code ownership transfer.',
      'Automated multi-channel WhatsApp and email lead notifications via custom webhooks.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'WhatsApp Webhooks'],
    relatedWorkSlug: 'enterprise-crm-platform',
  },
  {
    slug: 'digital-marketing-cgi-meta-seo-growth',
    title: 'Full-Funnel CGI Ads, Meta Acquisition & Technical SEO Scale',
    seoTitle: 'CGI Ads, Meta & SEO Growth Case Study',
    seoDescription:
      'How WexLogic combines 3D CGI & VFX ads, 16+ vertical reels, Meta creative testing, and technical SEO to capture organic and paid demand.',
    vertical: 'Digital Marketing',
    pillarSlug: 'digital-marketing',
    client: 'Multi-Brand Digital Growth Campaigns',
    location: 'India',
    timeline: '10–14 Day CGI Sprints + Monthly SEO',
    publishedAt: '2026-12-05',
    image: '/seo & marketing/seo-case-1.webp',
    summary:
      'WexLogic paired photorealistic 3D CGI social ads and vertical-first 9:16 reels with high-contrast Meta creative suites and technical SEO programs to drive organic visibility and lower acquisition friction.',
    keyOutcomes: [
      {
        label: 'Organic Search Growth',
        value: '10x Organic Traffic',
        context: 'Top-3 keyword rankings via technical SEO audits & content marketing',
      },
      {
        label: 'CGI Campaign Turnaround',
        value: '10–14 Days',
        context: 'Storyboarding, 3D digital twin texturing, lighting & 4K render',
      },
      {
        label: 'Social Creative Output',
        value: '27+ Campaign Assets',
        context: 'High-contrast WebP posters, Meta ad creatives & outdoor formats',
      },
      {
        label: 'Short-Form Video Library',
        value: '16+ Vertical Reels',
        context: '9:16 mobile-first hooks, artist promos & launch teasers',
      },
    ],
    problem:
      'Static social creatives suffered from rapid feed fatigue and rising Meta ad costs, while poorly structured websites lacked technical crawlability, Schema.org markup, and high-intent commercial landing pages for organic search.',
    solution:
      'WexLogic produced reusable 3D CGI visual hooks and 9:16 vertical reels engineered for the first three seconds of mobile feeds, paired with Meta Pixel/Conversions API funnel tracking and technical SEO cleanups targeting commercial search intent.',
    measurableResults: [
      'Achieved Top 3 keyword rankings and 10x organic traffic growth in SEO & digital marketing engagements.',
      'Delivered fast-loading WebP social creative suites and reusable 3D CGI assets without physical shoot logistics.',
      'Connected Meta Ads creative testing directly to conversion-focused landing pages.',
    ],
    stack: ['Blender 3D / VFX', 'Meta Ads & CAPI', 'Technical SEO', 'Schema.org JSON-LD', '9:16 Reels'],
    relatedWorkSlug: 'seo-and-marketing',
  },
  {
    slug: 'event-management-garba-mega-utsav-scale',
    title: 'Mega-Scale Navratri Festival Production & Phased Ticket Growth',
    seoTitle: 'Garba Festival Production Case Study',
    seoDescription:
      'End-to-end 360-degree LED staging, crowd logistics, and 16+ vertical reels/posters for Garba Mega Utsav Fusion 3.0 with 15,000+ attendees.',
    vertical: 'Event Management',
    pillarSlug: 'event-management',
    client: 'Garba Mega Utsav Fusion 3.0',
    location: 'Rajasthan, India',
    timeline: 'Multi-Phase Campaign & Live Festival',
    publishedAt: '2026-12-10',
    image: '/garba-mega-utsav-fusion-3.webp',
    summary:
      'WexLogic executed full-scale festival production—360-degree LED staging, D&B sound arrays, celebrity/artist coordination, and QR access checkpoints—alongside a phased teaser-to-sold-out reels and poster marketing campaign.',
    keyOutcomes: [
      {
        label: 'Total Attendees Handled',
        value: '15,000+',
        context: 'Multi-night arena layout with QR-coded entry checkpoints',
      },
      {
        label: 'Stage & Audio Engineering',
        value: '360° LED + D&B Rig',
        context: 'Synchronized intelligent lighting & zero-glitch live audio',
      },
      {
        label: 'Event Reels Produced',
        value: '16 Vertical Reels',
        context: 'Poster reveals, artist announcements, venue tours & ticket drops',
      },
      {
        label: 'Campaign Creative System',
        value: '27+ Event Creatives',
        context: 'Early-bird, Phase 3 tickets, food stalls, sponsor & print kits',
      },
    ],
    problem:
      'Multi-thousand attendee cultural festivals fail when physical crowd logistics, audio-visual production, and digital ticket marketing operate in silos—leading to gate bottlenecks, uneven acoustics, and stalled mid-campaign ticket sales.',
    solution:
      'WexLogic unified physical production and digital growth: engineering multi-tier arena layouts, D&B line array audio, 360-degree LED staging, and QR-coded entry checkpoints while executing a 5-phase social campaign across teasers, lineup announcements, ticket phases, and stall promotions.',
    measurableResults: [
      'Managed 15,000+ festival attendees smoothly with QR-coded digital access checkpoints.',
      'Delivered zero-glitch live audio, synchronized lighting, and multi-camera event coverage.',
      'Rolled out dedicated creative kits for early-bird tickets, Phase 3 drops, artist promos, and food/retail stalls.',
    ],
    stack: ['360° LED & Truss', 'D&B Sound Array', 'QR Ticketing Flow', '9:16 Event Reels', 'Geo Meta Ads'],
    relatedWorkSlug: 'garba-mega-utsav-fusion-3',
  },
]

export function getCaseStudies(): CaseStudy[] {
  return CASE_STUDIES
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug)
}
