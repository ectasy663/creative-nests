// Structured AEO/GEO Insights articles engineered for AI Overviews & buyer comparison queries.

export interface InsightSection {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface InsightArticle {
  slug: string
  status: 'draft' | 'published'
  title: string
  seoTitle: string
  seoDescription: string
  category: string
  pillarSlug: string
  publishedAt: string
  updatedAt: string
  readTime: string
  author: {
    name: string
    role: string
  }
  coverImage: string
  quickAnswer: string
  sections: InsightSection[]
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'custom-nextjs-crm-vs-hubspot-salesforce-india',
    status: 'draft',
    title: 'Custom Next.js CRM vs. HubSpot & Salesforce: Cost & ROI Guide for Indian SMEs [DRAFT]',
    seoTitle: 'Custom Next.js CRM vs HubSpot & Salesforce',
    seoDescription:
      'Compare custom Next.js CRM builds against HubSpot and Salesforce on 3-year license cost, WhatsApp automation, and workflow fit for Indian SMEs.',
    category: 'IT Solutions',
    pillarSlug: 'it-solutions',
    publishedAt: '2026-12-12',
    updatedAt: '2026-12-15',
    readTime: '5 min read',
    author: {
      name: 'WexLogic Studio',
      role: 'Engineering & Architecture Team',
    },
    coverImage: '/CRM/crm1.webp',
    quickAnswer:
      'Choose HubSpot or Salesforce when you need standard sales pipelines live in under two weeks (₹45,000 integration setup). Choose a custom Next.js and PostgreSQL CRM (₹1,40,000 build) when 15+ user seats, custom WhatsApp/ERP workflows, and recurring per-seat SaaS license fees cost more over 12–24 months than owning your platform.',
    sections: [
      {
        id: 'when-off-the-shelf-wins',
        heading: 'When HubSpot or Salesforce Makes Sense',
        paragraphs: [
          '[DRAFT TEMPLATE — Expand with real client migration examples] Off-the-shelf CRMs excel when your sales motion follows standard contact-deal stages and your team wants out-of-the-box email sequences immediately.',
        ],
        bullets: [
          'Fast 2-week website & webhook integration setup (WexLogic Integration Tier: ₹45,000).',
          'Minimal upfront engineering cost for small 2–5 seat sales teams.',
          'Rich native app marketplaces if you already rely on third-party marketing suites.',
        ],
      },
      {
        id: 'when-custom-nextjs-crm-wins',
        heading: 'When a Custom Next.js CRM Saves More Money',
        paragraphs: [
          '[DRAFT TEMPLATE — Insert 24-month seat-cost comparison table for 15–50 users] Per-user SaaS pricing compounds quickly as operations, procurement, and finance staff need access alongside sales reps.',
        ],
        bullets: [
          'Zero per-seat license fees: pay only predictable database & serverless hosting costs.',
          'Unify sales pipelines, vendor procurement, inventory, and accounts in one Next.js dashboard.',
          'Native WhatsApp Business webhook triggers and role-based permissions without enterprise tier upgrades.',
        ],
      },
      {
        id: 'decision-checklist',
        heading: '3-Question Buyer Decision Checklist',
        paragraphs: [
          'Before committing to an annual SaaS contract or a custom build, benchmark these three numbers:',
        ],
        bullets: [
          '[INSERT_NUMBER]: How many total staff seats (sales + ops + finance) need access in the next 18 months?',
          '[INSERT_NUMBER]: What is your 24-month total SaaS subscription + add-on cost vs. a ₹1,40,000 one-time custom build?',
          'Do you require offline warehouse/campus sync or custom Indian GST/ledger invoicing workflows?',
        ],
      },
    ],
  },
  {
    slug: 'cgi-vfx-ads-vs-traditional-video-shoots-roas',
    status: 'draft',
    title: 'CGI & VFX Ads vs. Traditional Commercial Video Shoots: Cost & ROAS Comparison [DRAFT]',
    seoTitle: 'CGI & VFX Ads vs Traditional Video Shoots',
    seoDescription:
      'Compare 3D CGI & VFX social ads against physical commercial shoots across production cost, 10–14 day turnaround, asset reuse, and Meta Ads ROAS.',
    category: 'Digital Marketing',
    pillarSlug: 'digital-marketing',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-15',
    readTime: '4 min read',
    author: {
      name: 'WexLogic Studio',
      role: 'CGI & Growth Production Team',
    },
    coverImage: '/cgi-vfx-thumbnail.webp',
    quickAnswer:
      '3D CGI & VFX ads outperform traditional studio shoots for D2C product launches and social hooks when brands need physics-defying visuals, zero travel/set logistics, and reusable digital twins. At WexLogic, a 15-second CGI campaign launches in 10–14 days starting at ₹49,000 and allows unlimited future seasonal re-renders.',
    sections: [
      {
        id: 'cost-and-logistics-comparison',
        heading: 'Production Cost & Logistics Breakdown',
        paragraphs: [
          '[DRAFT TEMPLATE — Add side-by-side INR cost breakdown for studio rental, crew, lighting vs. 3D CGI pipeline] Physical shoots require location permits, camera crews, shipping physical inventory, and reshoots whenever packaging changes.',
        ],
        bullets: [
          'WexLogic Core CGI Campaign: ₹49,000 (one 15s 1080p VFX ad, storyboarding, 2 revisions).',
          'WexLogic Domination Tier: ₹1,20,000 (three 15–30s 4K VFX ads with social hooks & unlimited revisions).',
          'Zero physical studio travel, set construction, or multi-day crew scheduling.',
        ],
      },
      {
        id: 'thumb-stop-and-roas',
        heading: 'Why 3D Visual Hooks Win the First 3 Seconds on Meta & Reels',
        paragraphs: [
          '[DRAFT TEMPLATE — Insert real Meta Ads 3-second hold rate & CPA benchmark from client campaigns] Pattern-breaking CGI scenes—oversized products in real city streets or impossible fluid simulations—interrupt automatic thumb scrolling.',
        ],
        bullets: [
          'Higher 3-second thumb-stop rate lowers CPMs in Meta Ads auctions.',
          'Digital twins can be re-lit and re-rendered for Diwali, summer sales, or new SKUs at a fraction of initial cost.',
          'Pairs seamlessly with 9:16 Reels editing and Conversions API retargeting.',
        ],
      },
      {
        id: 'when-to-shoot-live',
        heading: 'When You Should Still Pair CGI With Live Footage',
        paragraphs: [
          'For events, founder storytelling, and UGC testimonials, live vertical 9:16 footage builds human trust. The highest-performing Meta accounts combine CGI product hooks in the first 3 seconds with real human demonstrations immediately after.',
        ],
      },
    ],
  },
]

export function getInsights(): InsightArticle[] {
  return INSIGHTS
}

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((a) => a.slug === slug)
}
