// Structured FAQs and AEO Direct-Answer blocks shared between visible UI and FAQPage JSON-LD.
export interface FAQItem {
  question: string
  answer: string
}

export interface DirectAnswerBlock {
  question: string
  answer: string
}

// ── Homepage AEO Direct Answer & FAQs ───────────────────────────────────────
export const homeDirectAnswer: DirectAnswerBlock = {
  question: 'What does WexLogic do?',
  answer:
    'WexLogic is a creative technology and digital marketing agency in Rajasthan, India, serving clients worldwide. We combine CGI & VFX ads, Instagram reels, Meta paid advertising, technical SEO, brand identity design, Next.js web and app development, custom CRM/ERP software, and grand-scale event production under one roof with transparent milestone-based pricing.',
}

export const homeFaqData: FAQItem[] = [
  {
    question: 'What services does WexLogic offer?',
    answer:
      'WexLogic offers nine core services across marketing, creative production, and engineering: CGI & VFX Ads, Web & App Development (Next.js/React), Branding & Logo Design, SEO & Content Marketing, Paid Meta & Google Ads, Short-Form Video & Reels Editing, Custom CRM Systems, Enterprise ERP Solutions, and Event Planning & Management.',
  },
  {
    question: 'How much do WexLogic services cost?',
    answer:
      'Packages start at ₹25,000 for short-form Reels bundles, ₹29,000/month for SEO Growth Kickstart, ₹35,000 for brand identity design, ₹40,000/month for Meta Ads management, ₹49,000 for 15-second CGI ads, ₹89,000 for Next.js launch websites, ₹1,10,000 for core ERP builds, and ₹99,000+ for event production.',
  },
  {
    question: 'How long does it take to launch a website, CRM, or CGI campaign?',
    answer:
      'A 15-second CGI campaign takes 10 to 14 days from storyboarding to 4K render. HubSpot or Salesforce CRM integrations take about 2 weeks, launch websites take 2 to 4 weeks, and bespoke SaaS, CRM, or ERP platforms ship in 4 to 10 weeks using milestone-based staging sprints.',
  },
  {
    question: 'Where is WexLogic located and do you work with clients outside Rajasthan?',
    answer:
      'WexLogic is based in Rajasthan, India, and works with startups, D2C brands, colleges, event organizers, and enterprises across India and internationally. All engineering, branding, CGI, and performance marketing engagements run via dedicated staging portals, WhatsApp, and Slack.',
  },
  {
    question: 'What tech stack does WexLogic use for web apps, CRMs, and ERPs?',
    answer:
      'We build production web applications, CRMs, and ERPs using Next.js, React, TypeScript, Tailwind CSS, Node.js, PostgreSQL, and Prisma ORM. This server-first stack delivers sub-second Core Web Vitals, strict role-based security, and clean API/webhook integrations.',
  },
  {
    question: 'Do clients receive full ownership of source code and creative assets?',
    answer:
      'Yes. Upon milestone completion and final payment, WexLogic transfers 100% ownership of all custom source code repositories, design systems, 3D/CGI project files, and marketing creatives directly to the client, backed by an upfront NDA when required.',
  },
]

// ── Services Overview (/services) AEO Direct Answer & FAQs ──────────────────
export const servicesDirectAnswer: DirectAnswerBlock = {
  question: 'How does WexLogic combine creative marketing and software engineering?',
  answer:
    'Most agencies separate creative production from engineering, causing slow websites and disconnected ad funnels. WexLogic pairs scroll-stopping CGI ads, reels, and brand design with Next.js web platforms, technical SEO, and custom CRM lead pipelines so every click lands on a fast, conversion-engineered destination.',
}

export const servicesOverviewFaqData: FAQItem[] = [
  {
    question: 'Can we bundle CGI ads or Meta ads with a custom landing page or CRM?',
    answer:
      'Yes. Bundling CGI/Reels production and Meta Ads with a custom Next.js landing page and CRM webhook pipeline is one of our most popular engagements because it eliminates lead leakage and improves conversion rates.',
  },
  {
    question: 'How does WexLogic structure pricing and payments?',
    answer:
      'One-time engineering, branding, CGI, and event projects use transparent milestone-based pricing split across discovery, staging review, and final launch. Ongoing SEO and Paid Ads retainers run on a predictable monthly schedule with clear deliverable quotas.',
  },
  {
    question: 'Do you sign NDAs and transfer intellectual property?',
    answer:
      'Yes. We execute mutual Non-Disclosure Agreements before reviewing confidential specifications or pre-launch creatives, and all final source code, brand assets, and renders belong exclusively to you upon completion.',
  },
  {
    question: 'How do we start a project with WexLogic?',
    answer:
      'Submit our 30-second project brief on the Contact page or message us on WhatsApp at +91 77372 97548. We schedule a free 20-minute discovery call within 12 hours to scope deliverables, timeline, and budget.',
  },
]

// ── Per-Service AEO Direct Answers (45–60 words each) ───────────────────────
export const serviceAnswerMap: Record<string, DirectAnswerBlock> = {
  'cgi-vfx-ads': {
    question: 'How do CGI and VFX ads help brands grow faster on social media?',
    answer:
      'CGI and VFX ads use photorealistic 3D product twins and physics-defying visual hooks to stop scrolling within the first three seconds. Compared to traditional physical shoots, WexLogic builds reusable 3D assets with unlimited lighting and camera angles in 10–14 days starting at ₹49,000, maximizing Instagram and Meta ad ROAS.',
  },
  'web-app-dev': {
    question: 'Why choose WexLogic for Next.js web and application development?',
    answer:
      'WexLogic engineers fast, SEO-ready websites and full-stack SaaS platforms using Next.js App Router, React, TypeScript, and PostgreSQL. Our builds achieve sub-second load speeds, clean semantic markup, and scalable API integrations, starting at ₹89,000 for launch websites and ₹2,50,000 for enterprise web apps.',
  },
  'branding-logo': {
    question: 'What is included in a WexLogic branding and logo identity package?',
    answer:
      'A WexLogic branding package delivers custom geometric logo marks, curated typography and color palettes, print and digital stationery, social media templates, and a structured Brand Book. Packages start at ₹35,000 for Essential Identity and ₹95,000 for a complete brand universe ready for outdoor, print, and digital scale.',
  },
  'seo-marketing': {
    question: 'How does WexLogic technical SEO generate compounding organic leads?',
    answer:
      'WexLogic combines codebase-level technical SEO audits, Schema.org structured data, Core Web Vitals optimization, commercial keyword mapping, and authoritative content production. Retainers start at ₹29,000/month for 4 optimized articles and on-page fixes, helping businesses rank on Google, Bing, and AI answer engines.',
  },
  'paid-ads-meta': {
    question: 'How does WexLogic maximize ROI on Meta and paid ad campaigns?',
    answer:
      'We pair scroll-stopping ad creatives and video hooks with full-funnel Meta Pixel and Conversions API tracking, lookalike audience testing, and landing page optimization. Plans start at ₹40,000/month with weekly creative iterations and transparent ROAS and CPA reporting.',
  },
  'video-editing': {
    question: 'What makes WexLogic short-form reels and video editing convert?',
    answer:
      'WexLogic edits vertical-first 9:16 Reels, TikToks, and Shorts engineered around first-second visual hooks, kinetic subtitles, custom sound design, and crisp color grading. Our Short-Form Bundle delivers 10 edited reels for ₹25,000, while 2-minute cinematic brand films start at ₹60,000.',
  },
  'crm-systems': {
    question: 'Should you choose HubSpot/Salesforce integration or a bespoke CRM?',
    answer:
      'Off-the-shelf CRMs work well for standard sales teams, while bespoke Next.js CRMs eliminate per-seat license bloat and fit custom workflows. WexLogic delivers HubSpot or Salesforce webhook integrations in 2 weeks (₹45,000) or builds custom multi-pipeline CRMs with WhatsApp triggers starting at ₹1,40,000.',
  },
  'erp-solutions': {
    question: 'What operations can a custom WexLogic ERP system unify?',
    answer:
      'A custom WexLogic ERP unifies inventory tracking, procurement, order management, employee schedules, financial ledgers, and role-based analytics into one fast web dashboard. Starting at ₹1,10,000 for Core Operations and ₹2,80,000 for Full Enterprise, our ERPs replace fragmented spreadsheets.',
  },
  'event-planning-management': {
    question: 'What does WexLogic handle in end-to-end event planning and production?',
    answer:
      'WexLogic manages festival and corporate event production end-to-end: 360-degree LED stage and truss design, D&B audio-visual engineering, artist and celebrity coordination, venue logistics, ticketing checkpoints, and full campaign creatives. Single event production starts at ₹99,000+ and multi-day festivals at ₹2,49,000+.',
  },
}

// ── Per-Service FAQs (Paired with FAQPage JSON-LD) ──────────────────────────
export const serviceFaqMap: Record<string, FAQItem[]> = {
  'cgi-vfx-ads': [
    {
      question: 'How long does a 15-second CGI or VFX ad take to produce?',
      answer:
        'A standard 15-second CGI campaign takes 10 to 14 days, covering concept storyboarding, 3D product modeling and texturing, physics simulation, lighting, and final 1080p or 4K compositing.',
    },
    {
      question: 'What is the pricing for CGI and VFX ad production?',
      answer:
        'The Core Campaign tier is ₹49,000 for one 15-second 1080p VFX ad with 2 revision rounds. The Domination Tier is ₹1,20,000 for three 15–30 second 4K VFX ads with social hooks and unlimited revisions.',
    },
    {
      question: 'Do I need to ship my physical product to shoot a CGI ad?',
      answer:
        'No. We only need product reference photos, CAD files if available, or label artwork to construct an exact 3D digital twin that can be reused across future seasonal campaigns.',
    },
  ],
  'web-app-dev': [
    {
      question: 'What tech stack do you use for websites and SaaS applications?',
      answer:
        'We build with Next.js App Router, React, TypeScript, Tailwind CSS, Node.js, and PostgreSQL with Prisma ORM, ensuring fast server-side rendering, strong SEO, and clean maintainability.',
    },
    {
      question: 'How much does a custom Next.js website or web app cost?',
      answer:
        'The Startup Launch package is ₹89,000 for a 5-page responsive, SEO-configured site with 1 month of support. Full Enterprise SaaS applications with custom logic, dashboards, and APIs start at ₹2,50,000.',
    },
    {
      question: 'Will my website be SEO-ready and mobile-responsive at launch?',
      answer:
        'Yes. Every web project ships with semantic HTML, dynamic sitemaps, Open Graph metadata, JSON-LD structured data, Core Web Vitals optimization, and responsive layouts tested across mobile and desktop.',
    },
  ],
  'branding-logo': [
    {
      question: 'What deliverables are included in the Branding & Logo packages?',
      answer:
        'Essential Identity (₹35,000) includes your primary logo, color palette, typography system, letterhead, business card design, and basic usage guidelines. Total Brand Universe (₹95,000) adds a full Brand Book, social templates, and packaging design.',
    },
    {
      question: 'Which file formats do we receive for logos and brand assets?',
      answer:
        'You receive scalable vector source files (SVG, AI, EPS, PDF) alongside print-ready CMYK files and web-optimized PNG/WebP assets.',
    },
    {
      question: 'How many design concepts and revisions are included?',
      answer:
        'We present multiple strategic visual directions after competitive moodboarding and iterate collaboratively through structured revision rounds until the identity is final.',
    },
  ],
  'seo-marketing': [
    {
      question: 'What is included in your monthly SEO retainers?',
      answer:
        'Growth Kickstart (₹29,000/month) includes keyword mapping, on-page optimization, 4 SEO-optimized articles per month, and monthly performance reporting. Market Domination (₹75,000/month) includes competitor audits, full technical cleanups, 8 articles/month, and a dedicated lead.',
    },
    {
      question: 'Do you optimize for AI Overviews, ChatGPT, and Perplexity as well as Google?',
      answer:
        'Yes. Our technical SEO workflow implements Schema.org JSON-LD graphs, FAQPage markup, llms.txt manifests, and direct-answer content structures designed for both traditional search and AI answer engines.',
    },
    {
      question: 'How soon can we expect measurable organic traffic growth?',
      answer:
        'Technical crawl fixes and metadata improvements typically show indexing gains within 2 to 4 weeks, while competitive commercial keyword rankings and organic lead volume compound over 3 to 6 months.',
    },
  ],
  'paid-ads-meta': [
    {
      question: 'What is the management fee for Meta and paid ad campaigns?',
      answer:
        'Starter Campaign management is ₹40,000/month (setup, weekly creative edits, optimization, monthly reports). Scale Tier is ₹90,000/month (multi-channel funnels, unlimited ad creative assets, daily scaling, and weekly sync calls), excluding direct ad spend.',
    },
    {
      question: 'Do you create the ad videos, reels, and posters as well as manage bids?',
      answer:
        'Yes. Unlike media-only agencies, WexLogic produces high-contrast static creatives, edited reels, and ad copy in-house so creative fatigue never bottlenecks campaign performance.',
    },
    {
      question: 'Do you configure Meta Pixel and Conversions API tracking?',
      answer:
        'Yes. Every campaign begins with clean Pixel, event, and server-side Conversions API setup so Meta and Google algorithms optimize accurately for qualified leads and purchases.',
    },
  ],
  'video-editing': [
    {
      question: 'How many reels are included in the Short-Form Bundle and what does it cost?',
      answer:
        'Our Short-Form Bundle is ₹25,000 and includes 10 edited Reels, TikToks, or YouTube Shorts with 3-second hook structuring, kinetic subtitles, sound effects, and 2 rounds of revision.',
    },
    {
      question: 'Do you edit longer cinematic brand films or event recap videos?',
      answer:
        'Yes. Our Cinematic Promos package (₹60,000) delivers a 2-minute brand or event film with color grading, custom soundscapes, motion graphics overlays, and 3 revision rounds.',
    },
    {
      question: 'How do we share raw footage and receive final exports?',
      answer:
        'You upload raw clips via Google Drive or Frame.io, and we deliver platform-ready vertical (9:16) and widescreen (16:9) MP4 exports optimized for crisp social playback.',
    },
  ],
  'crm-systems': [
    {
      question: 'How long does it take to integrate HubSpot or Salesforce with our website?',
      answer:
        'Our Integration Tier (₹45,000) takes 2 weeks to connect HubSpot or Salesforce with custom form webhooks, automated email/WhatsApp triggers, and lead routing rules.',
    },
    {
      question: 'When should a business build a bespoke CRM instead of buying SaaS seats?',
      answer:
        'A Bespoke CRM Build (₹1,40,000) pays off when per-user SaaS licenses exceed your budget or you need custom sales, vendor, procurement, and finance workflows in one unified dashboard without recurring seat fees.',
    },
    {
      question: 'Can your CRM systems trigger automated WhatsApp and email follow-ups?',
      answer:
        'Yes. We wire webhook triggers directly into official WhatsApp Business APIs and transactional email providers so new leads receive instant responses and zero follow-ups slip through.',
    },
  ],
  'erp-solutions': [
    {
      question: 'What modules are included in a custom WexLogic ERP?',
      answer:
        'Core Operations (₹1,10,000) covers inventory, order tracking, admin role panels, and CSV exports. Full Enterprise (₹2,80,000) adds financial ledgers, HR/timetable workflows, multi-tenant permissions, and real-time analytics.',
    },
    {
      question: 'Can you migrate our existing Excel spreadsheets into the ERP without downtime?',
      answer:
        'Yes. We audit your spreadsheet formulas and operational rules first, write validated import pipelines, and run parallel staging checks before switching teams over cleanly.',
    },
    {
      question: 'Does the ERP support role-based access and offline or low-network environments?',
      answer:
        'Yes. We implement granular department/role permissions and resilient syncing patterns so warehouse, campus, or field teams work reliably even on unstable connections.',
    },
  ],
  'event-planning-management': [
    {
      question: 'What scale of events can WexLogic plan and produce?',
      answer:
        'We produce everything from corporate summits and college fests to mega-scale cultural festivals like Garba Mega Utsav Fusion 3.0 with 15,000+ attendees, 360-degree LED stages, and multi-day logistics.',
    },
    {
      question: 'What is the pricing for event planning and management?',
      answer:
        'Single Event Production starts at ₹99,000+ (stage, truss, sound, lighting, and on-ground show direction). Mega Festival Execution starts at ₹2,49,000+ (end-to-end staging, celebrity coordination, crowd safety, and drone/media coverage).',
    },
    {
      question: 'Can WexLogic handle both the physical event production and digital ticket marketing?',
      answer:
        'Yes. We combine on-ground stage/AV production with phased poster design, artist announcement reels, Meta ticket-launch ads, and sponsor/stall creative kits.',
    },
  ],
}

// ── Contact Page FAQs (Matched verbatim with ContactPage FAQPage JSON-LD) ──
export const faqData: FAQItem[] = [
  {
    question: 'What is the typical turnaround time for a CGI video?',
    answer:
      'A standard 15-second high-fidelity CGI campaign typically takes 10 to 14 days. This covers storyboarding, texturing 3D digital twins, lighting setup, and final frame compositions.',
  },
  {
    question: 'Do you build custom integrations for CRM and ERP?',
    answer:
      'Yes. We build bespoke client pipelines and logistics worksheets from scratch using Next.js and secure APIs, or integrate Salesforce/HubSpot to automate messaging triggers.',
  },
  {
    question: 'What is your pricing model for engineering platforms?',
    answer:
      'We structure projects on milestone-based scoping. You receive a transparent outline of requirements and split payments across staging check-ins before final production release.',
  },
  {
    question: 'Do you sign Non-Disclosure Agreements (NDA)?',
    answer:
      'Absolutely. We protect intellectual property and telemetry data for all clients. NDAs are completed before technical specifications or asset sheets are exchanged.',
  },
  {
    question: 'How does the SEO and marketing methodology work?',
    answer:
      'We perform a technical SEO audit to fix codebase-level crawlability issues, map high-intent commercial keywords, and publish optimized content to capture organic traffic without dependency on paid ads.',
  },
  {
    question: 'What technologies do you use for web and app development?',
    answer:
      'We build our digital applications using Next.js, React, TypeScript, TailwindCSS, and Node.js. For database systems, we integrate robust architectures like PostgreSQL, Prisma, and serverless edge databases to ensure sub-second rendering speeds.',
  },
  {
    question: 'Can you optimize or redesign our existing legacy systems?',
    answer:
      'Yes. We specialize in refactoring slow monolithic sites into modern edge-rendered applications, migrating databases with zero downtime, and streamlining operational ERP flow sheets.',
  },
  {
    question: 'Do we get ownership of the source code and assets?',
    answer:
      'Absolutely. Once the project milestones are completed and approved, full ownership of the source code, design systems, CGI project files, and marketing assets is transferred entirely to your organization.',
  },
  {
    question: 'How do you ensure project updates and communication?',
    answer:
      'We operate on staging-based workflows. We set up private staging URLs where you can inspect real-time progress, run cohort check-ins, and communicate directly with our engineering team via dedicated Slack or WhatsApp channels.',
  },
]
