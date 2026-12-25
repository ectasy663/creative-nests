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
    status: 'published',
    title: 'Custom Next.js CRM vs. HubSpot & Salesforce: Cost & ROI Guide for Indian SMEs',
    seoTitle: 'Custom Next.js CRM vs HubSpot & Salesforce',
    seoDescription:
      'Compare custom Next.js CRM builds against HubSpot and Salesforce on setup cost, per-seat licensing, WhatsApp automation, and workflow fit in India.',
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
      'Choose HubSpot or Salesforce when you need standard sales pipelines live in two weeks (WexLogic Integration Tier: ₹45,000). Choose a custom Next.js and PostgreSQL CRM (₹1,40,000 build) when multi-department access across sales, procurement, and finance makes recurring per-user SaaS licenses more expensive than owning your platform.',
    sections: [
      {
        id: 'when-off-the-shelf-wins',
        heading: 'When HubSpot or Salesforce Makes Sense',
        paragraphs: [
          'Off-the-shelf CRMs excel when your sales motion follows standard contact-to-deal stages and a small team needs out-of-the-box email tracking immediately without custom operational modules.',
        ],
        bullets: [
          'Fast 2-week website & webhook integration setup (WexLogic Integration Tier: ₹45,000).',
          'Predictable starter cost for lean 2–5 seat sales teams.',
          'Prebuilt third-party app marketplaces if you already run standardized marketing suites.',
        ],
      },
      {
        id: 'when-custom-nextjs-crm-wins',
        heading: 'When a Custom Next.js CRM Saves More Money',
        paragraphs: [
          'Per-user SaaS licensing scales aggressively as project managers, vendor procurement staff, and finance teams need visibility alongside sales reps. A custom Next.js + PostgreSQL build removes per-seat charges entirely.',
        ],
        bullets: [
          'Zero per-seat license fees: pay only predictable database and serverless hosting costs.',
          'Unify 7+ operational areas—sales pipelines, projects, vendors, finance, and analytics—in one dashboard.',
          'Native WhatsApp Business webhook triggers and granular role permissions without enterprise tier upgrades.',
        ],
      },
      {
        id: 'decision-checklist',
        heading: '3-Question Buyer Decision Checklist',
        paragraphs: [
          'Before signing an annual SaaS seat contract or commissioning a bespoke build, evaluate these three criteria:',
        ],
        bullets: [
          'Team breadth: Will operations, procurement, and finance teams also log into the CRM daily?',
          '24-month Total Cost of Ownership: Compare 24 months of multi-seat SaaS renewals against a one-time ₹1,40,000 bespoke CRM build.',
          'Custom workflow needs: Do you require offline warehouse/campus sync, custom ledgers, or automated WhatsApp lead routing?',
        ],
      },
    ],
  },
  {
    slug: 'cgi-vfx-ads-vs-traditional-video-shoots-roas',
    status: 'published',
    title: 'CGI & VFX Ads vs. Traditional Commercial Video Shoots: Cost & Turnaround Guide',
    seoTitle: 'CGI & VFX Ads vs Traditional Video Shoots',
    seoDescription:
      'Compare 3D CGI & VFX social ads against physical commercial shoots across production cost, 10–14 day turnaround, asset reuse, and social feed retention.',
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
      '3D CGI & VFX ads outperform traditional studio shoots for product launches and social hooks when brands need physics-defying visuals, zero travel/set logistics, and reusable digital twins. At WexLogic, a 15-second CGI campaign launches in 10–14 days starting at ₹49,000 and supports unlimited future seasonal re-renders.',
    sections: [
      {
        id: 'cost-and-logistics-comparison',
        heading: 'Production Cost & Logistics Breakdown',
        paragraphs: [
          'Physical commercial shoots require location permits, camera crews, studio lighting rentals, shipping physical inventory, and full reshoots whenever packaging or seasonal offers change. A 3D CGI pipeline eliminates physical set constraints.',
        ],
        bullets: [
          'WexLogic Core CGI Campaign: ₹49,000 (one 15s 1080p VFX ad, storyboarding, 2 revision rounds).',
          'WexLogic Domination Tier: ₹1,20,000 (three 15–30s 4K VFX ads with social hooks and unlimited revisions).',
          'Zero physical studio travel, set construction, or multi-day crew scheduling.',
        ],
      },
      {
        id: 'thumb-stop-and-roas',
        heading: 'Why 3D Visual Hooks Win the First 3 Seconds on Meta & Reels',
        paragraphs: [
          'Human attention on vertical feeds filters out predictable studio footage within milliseconds. Pattern-breaking CGI scenes—oversized products integrated into streetscapes or fluid simulations—interrupt automatic scrolling in the first three seconds.',
        ],
        bullets: [
          'Stronger 3-second thumb-stop openers built directly for 9:16 mobile feeds.',
          'Reusable 3D digital twins can be re-lit and re-rendered for festive drops or new SKUs without re-shooting.',
          'Pairs cleanly with Meta Pixel/Conversions API retargeting and A/B hook testing.',
        ],
      },
      {
        id: 'when-to-shoot-live',
        heading: 'When to Pair CGI With Live Footage',
        paragraphs: [
          'For live festivals, founder storytelling, and customer testimonials, real 9:16 vertical footage builds immediate human trust. High-converting social accounts pair a 3D CGI hook in the opening 3 seconds with real product demonstrations or event energy immediately after.',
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
