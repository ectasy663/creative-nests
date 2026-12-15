// Structured, LLM-citable Case Studies (Problem -> Solution -> Measurable Result) with [REPLACE_METRIC] placeholders.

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
      'How WexLogic replaced fragmented spreadsheets with a unified Next.js CRM and operations portal—template with [REPLACE_METRIC] outcome cards.',
    vertical: 'IT Solutions',
    pillarSlug: 'it-solutions',
    client: '[REPLACE_CLIENT_NAME — B2B / Multi-Team Enterprise]',
    location: 'Rajasthan, India',
    timeline: '[REPLACE_TIMELINE — e.g. 6 weeks]',
    publishedAt: '2026-12-01',
    image: '/CRM/crm1.webp',
    summary:
      'WexLogic engineered a custom Next.js 16 and PostgreSQL CRM & operations hub uniting sales pipelines, vendor procurement, project tracking, and finance accounts while eliminating per-seat SaaS fees.',
    keyOutcomes: [
      {
        label: 'Lead Response Time',
        value: '[REPLACE_METRIC: e.g. -65%]',
        context: 'Automated WhatsApp & email webhook routing on form submission',
      },
      {
        label: 'Manual Spreadsheet Hours',
        value: '[REPLACE_METRIC: e.g. 14 hrs/wk saved]',
        context: 'Unified sales, vendor procurement & ledger dashboards',
      },
      {
        label: 'Page Load Speed (LCP)',
        value: '[REPLACE_METRIC: e.g. 0.7s]',
        context: 'Server-rendered Next.js App Router with PostgreSQL + Prisma',
      },
      {
        label: 'Annual SaaS License Savings',
        value: '[REPLACE_METRIC: e.g. ₹2.4L/yr]',
        context: 'Replaced per-user third-party seats with owned bespoke CRM',
      },
    ],
    problem:
      'Sales teams, procurement coordinators, and finance staff operated across disconnected spreadsheets and legacy tools. Leads captured from web forms and WhatsApp were delayed by manual entry, causing pipeline leakage and inconsistent weekly reporting.',
    solution:
      'WexLogic audited the end-to-end customer lifecycle and built a modular Next.js App Router CRM backed by PostgreSQL and Prisma ORM. The platform introduced role-based access, instant WhatsApp/email webhook triggers, vendor procurement tracking, and live executive analytics.',
    measurableResults: [
      '[REPLACE_METRIC]: Reduction in uncontacted leads after automated webhook routing.',
      '[REPLACE_METRIC]: Faster quote turnaround across sales and finance teams.',
      '[REPLACE_METRIC]: Sub-second dashboard navigation and zero downtime during migration.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'WhatsApp Webhooks'],
    relatedWorkSlug: 'enterprise-crm-platform',
  },
  {
    slug: 'digital-marketing-cgi-meta-seo-growth',
    title: 'Full-Funnel CGI Ads, Meta Acquisition & Technical SEO Scale',
    seoTitle: 'CGI Ads, Meta & SEO Growth Case Study',
    seoDescription:
      'How WexLogic combined 3D CGI ads, vertical reels, Meta Pixel/CAPI funnels, and technical SEO—template with [REPLACE_METRIC] outcome cards.',
    vertical: 'Digital Marketing',
    pillarSlug: 'digital-marketing',
    client: '[REPLACE_CLIENT_NAME — D2C / Consumer Brand]',
    location: 'India',
    timeline: '[REPLACE_TIMELINE — e.g. 90-day sprint]',
    publishedAt: '2026-12-05',
    image: '/seo & marketing/seo-case-1.webp',
    summary:
      'WexLogic paired thumb-stopping 3D CGI social ads and 9:16 Instagram reels with Conversions API Meta campaigns and technical Schema/SEO fixes to lower customer acquisition costs and compound organic search traffic.',
    keyOutcomes: [
      {
        label: 'Meta Ads ROAS',
        value: '[REPLACE_METRIC: e.g. 4.2x]',
        context: '3D CGI hook variations paired with Meta CAPI conversion tracking',
      },
      {
        label: 'Cost Per Acquisition (CPA)',
        value: '[REPLACE_METRIC: e.g. -38%]',
        context: 'In-house creative refresh cycle eliminating ad fatigue',
      },
      {
        label: 'Organic Search Traffic',
        value: '[REPLACE_METRIC: e.g. +240%]',
        context: 'Technical crawl fixes, JSON-LD schema & commercial content clusters',
      },
      {
        label: '3-Second Video Hold Rate',
        value: '[REPLACE_METRIC: e.g. 41%]',
        context: 'Vertical-first 9:16 reels & physics-defying CGI openers',
      },
    ],
    problem:
      'Rising CPMs and static ad fatigue caused Meta ROAS to stagnate, while the brand website suffered from thin metadata, missing structured data, and slow mobile rendering that hurt both paid landing conversion rates and Google organic rankings.',
    solution:
      'WexLogic built a reusable 3D product twin to produce multiple 15-second CGI ad hooks without physical shoot logistics, restructured Meta campaigns around server-side Conversions API events, and shipped a technical SEO + AEO overhaul with FAQ schemas and commercial landing pages.',
    measurableResults: [
      '[REPLACE_METRIC]: Increase in qualified inbound leads across paid and organic channels.',
      '[REPLACE_METRIC]: Top-3 Google ranking positions gained for commercial target keywords.',
      '[REPLACE_METRIC]: Higher reel watch-through rate compared to prior studio footage.',
    ],
    stack: ['Blender 3D / VFX', 'Meta Ads & CAPI', 'Technical SEO', 'Schema.org JSON-LD', '9:16 Reels'],
    relatedWorkSlug: 'seo-and-marketing',
  },
  {
    slug: 'event-management-garba-mega-utsav-scale',
    title: 'Mega-Scale Navratri Festival Production & Phased Ticket Growth',
    seoTitle: 'Garba Festival Production Case Study',
    seoDescription:
      'End-to-end 360-degree LED staging, crowd logistics, and phased reels/Meta ticket marketing for a 15,000+ attendee festival—with [REPLACE_METRIC] slots.',
    vertical: 'Event Management',
    pillarSlug: 'event-management',
    client: 'Garba Mega Utsav Fusion 3.0',
    location: 'Rajasthan, India',
    timeline: '[REPLACE_TIMELINE — e.g. 6-week campaign + live festival]',
    publishedAt: '2026-12-10',
    image: '/garba-mega-utsav-fusion-3.webp',
    summary:
      'WexLogic executed full-scale festival production—360-degree LED staging, D&B sound arrays, artist coordination, and QR access control—alongside a phased teaser-to-sold-out reels and Meta Ads ticket campaign.',
    keyOutcomes: [
      {
        label: 'Total Attendees Handled',
        value: '15,000+',
        context: 'Multi-night arena layout with QR-coded entry checkpoints',
      },
      {
        label: 'Ticket Campaign Sell-Through',
        value: '[REPLACE_METRIC: e.g. 100% Early Bird Sold Out]',
        context: 'Phased poster & 9:16 reel rollout + geo-targeted Meta ads',
      },
      {
        label: 'Organic Reel & Poster Reach',
        value: '[REPLACE_METRIC: e.g. 1.2M+ views]',
        context: '16+ vertical artist, venue, and countdown reels',
      },
      {
        label: 'Stage & Audio Uptime',
        value: '[REPLACE_METRIC: e.g. 100% Zero-Glitch]',
        context: 'Synchronized DMX lighting, 360° LED rig & D&B line array',
      },
    ],
    problem:
      'Large multi-night cultural festivals fail when physical crowd logistics, audio-visual production, and digital ticket marketing operate in silos—leading to slow entry queues, uneven sound coverage, and stalled mid-campaign ticket sales.',
    solution:
      'WexLogic unified physical production and digital marketing: designing a 360-degree LED stage with D&B line arrays and QR access checkpoints while executing a 5-phase creative campaign (teasers, lineup reveals, early-bird/phase ticket drops, stall/sponsor kits, and live recap reels).',
    measurableResults: [
      'Handled 15,000+ attendees smoothly across multi-night festival operations.',
      '[REPLACE_METRIC]: Reduction in gate entry wait times using QR digital checkpoints.',
      '[REPLACE_METRIC]: Increase in stall & sponsorship inquiries from dedicated vendor creatives.',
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
