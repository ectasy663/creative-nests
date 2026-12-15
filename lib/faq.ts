// FAQ shown on the Contact page; also published as FAQPage structured data.
export interface FAQItem {
  question: string
  answer: string
}

export const faqData: FAQItem[] = [
  {
    question: "What is the typical turnaround time for a CGI video?",
    answer: "A standard 15-second high-fidelity CGI campaign typically takes 10 to 14 days. This covers storyboarding, texturing 3D digital twins, lighting setup, and final frame compositions."
  },
  {
    question: "Do you build custom integrations for CRM and ERP?",
    answer: "Yes. We build bespoke client pipelines and logistics worksheets from scratch using Next.js and secure APIs, or integrate Salesforce/HubSpot to automate messaging triggers."
  },
  {
    question: "What is your pricing model for engineering platforms?",
    answer: "We structure projects on milestone-based scoping. You receive a transparent outline of requirements and split payments across staging check-ins before final production release."
  },
  {
    question: "Do you sign Non-Disclosure Agreements (NDA)?",
    answer: "Absolutely. We protect intellectual property and telemetry data for all clients. NDAs are completed before technical specifications or asset sheets are exchanged."
  },
  {
    question: "How does the SEO and marketing methodology work?",
    answer: "We perform a technical SEO audit to fix codebase-level crawlability issues, map high-intent commercial keywords, and publish optimized content to capture organic traffic without dependency on paid ads."
  },
  {
    question: "What technologies do you use for web and app development?",
    answer: "We build our digital applications using Next.js, React, TypeScript, TailwindCSS, and Node.js. For database systems, we integrate robust architectures like PostgreSQL, Prisma, and serverless edge databases to ensure sub-second rendering speeds."
  },
  {
    question: "Can you optimize or redesign our existing legacy systems?",
    answer: "Yes. We specialize in refactoring slow monolithic sites into modern edge-rendered applications, migrating databases with zero downtime, and streamlining operational ERP flow sheets."
  },
  {
    question: "Do we get ownership of the source code and assets?",
    answer: "Absolutely. Once the project milestones are completed and approved, full ownership of the source code, design systems, CGI project files, and marketing assets is transferred entirely to your organization."
  },
  {
    question: "How do you ensure project updates and communication?",
    answer: "We operate on staging-based workflows. We set up private staging URLs where you can inspect real-time progress, run cohort check-ins, and communicate directly with our engineering team via dedicated Slack or WhatsApp channels."
  }
]
