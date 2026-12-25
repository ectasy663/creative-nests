import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, CheckCircle2, Layers, Sparkles } from 'lucide-react'
import { Header } from '@/components/wexlogic/Header'
import { Footer } from '@/components/wexlogic/Footer'
import { Breadcrumbs } from '@/components/wexlogic/Breadcrumbs'
import { DirectAnswerSection } from '@/components/wexlogic/DirectAnswerSection'
import { FAQSection } from '@/components/wexlogic/FAQSection'
import { JsonLd } from '@/components/wexlogic/JsonLd'
import { getBlogPosts, getProjects, getServiceBySlug, getServices } from '@/lib/db'
import { getPillarBySlug, getPillars, type PillarService } from '@/data/pillars'
import { serviceAnswerMap, serviceFaqMap } from '@/lib/faq'
import {
  OG_IMAGE_URL,
  SITE_URL,
  absoluteUrl,
  breadcrumbNode,
  faqPageNode,
  metaDescription,
  pageGraphLd,
  seoTitle,
  serviceNode,
} from '@/lib/seo'

const DEFAULT_STACK_BY_SLUG: Record<string, string[]> = {
  'cgi-vfx-ads': ['Blender 3D', 'After Effects', 'Physics & Fluid Sim', '4K Compositing'],
  'web-app-dev': ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma'],
  'branding-logo': ['Vector Identity (SVG/AI)', 'Typography Systems', 'Print & Packaging', 'Brand Books'],
  'seo-marketing': ['Technical SEO', 'Schema.org JSON-LD', 'Core Web Vitals', 'llms.txt & AEO'],
  'paid-ads-meta': ['Meta Ads Manager', 'Meta Pixel & CAPI', 'Google Ads', 'A/B Creative Testing'],
  'video-editing': ['9:16 Vertical Reels', 'Motion Graphics', 'Sound Design', 'Color Grading'],
  'crm-systems': ['Next.js Dashboards', 'HubSpot & Salesforce API', 'WhatsApp Webhooks', 'PostgreSQL'],
  'erp-solutions': ['Multi-Tenant DB', 'Next.js 16', 'Prisma ORM', 'Offline-First Sync'],
  'event-planning-management': ['360-Deg LED Stage', 'D&B Sound Arrays', 'DMX Lighting', 'QR Access Control'],
}

function resolveServiceOrPillar(slug: string): {
  data: ReturnType<typeof getServiceBySlug>
  pillar?: PillarService
} {
  const pillar = getPillarBySlug(slug)
  if (pillar) return { data: pillar, pillar }
  return { data: getServiceBySlug(slug) }
}

export function generateStaticParams() {
  const serviceSlugs = getServices().map((service) => ({ slug: service.slug }))
  const pillarSlugs = getPillars().map((pillar) => ({ slug: pillar.slug }))
  return [...pillarSlugs, ...serviceSlugs]
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const { data: service, pillar } = resolveServiceOrPillar(slug)
  if (!service) {
    return {
      title: 'Service Not Found',
      robots: { index: false, follow: true },
    }
  }
  const answerBlock = pillar?.directAnswer || serviceAnswerMap[slug]
  const description = metaDescription(pillar?.seoDescription || answerBlock?.answer || service.desc, 155)
  const url = `${SITE_URL}/services/${slug}`
  const title = seoTitle(pillar?.seoTitle || `${service.title} Services & Pricing`, 49)
  const ogImage = service.image?.startsWith('/')
    ? absoluteUrl(service.image)
    : service.image || OG_IMAGE_URL

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: `${title} | WexLogic`,
      description,
      type: 'website',
      images: [{ url: ogImage, alt: `${service.title} — WexLogic` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | WexLogic`,
      description,
      images: [ogImage],
    },
  }
}

const SERVICE_TO_PROJECT_CATEGORIES: Record<string, string[]> = {
  'it-solutions': ['Web Development', 'CRM & Operations', 'EdTech & AI', 'AI & Automation'],
  'digital-marketing': ['CGI & VFX', 'Meta Ads', 'SEO & Marketing', 'Reels', 'Branding'],
  'event-management': ['Event Planning & Mgmt', 'Reels', 'Branding'],
  'cgi-vfx-ads': ['CGI & VFX', 'Reels'],
  'web-app-dev': ['Web Development', 'EdTech & AI'],
  'branding-logo': ['Branding'],
  'seo-marketing': ['SEO & Marketing'],
  'paid-ads-meta': ['Meta Ads', 'Reels'],
  'video-editing': ['Reels', 'CGI & VFX'],
  'crm-systems': ['CRM & Operations', 'AI & Automation'],
  'erp-solutions': ['CRM & Operations', 'EdTech & AI'],
  'event-planning-management': ['Event Planning & Mgmt', 'Reels', 'Branding'],
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { data, pillar } = resolveServiceOrPillar(slug)

  if (!data) {
    notFound()
  }

  const serviceUrl = `${SITE_URL}/services/${slug}`
  const answerBlock = pillar?.directAnswer || serviceAnswerMap[slug]
  const faqs = pillar?.faqs || serviceFaqMap[slug] || []
  const stack = pillar?.stack || DEFAULT_STACK_BY_SLUG[slug] || []

  const graphNodes: Record<string, unknown>[] = [
    serviceNode(data, serviceUrl),
    breadcrumbNode(
      [
        { name: 'Services', path: '/services' },
        { name: data.title, path: `/services/${slug}` },
      ],
      serviceUrl
    ),
  ]
  if (faqs.length > 0) {
    graphNodes.push(faqPageNode(faqs, serviceUrl))
  }

  const structuredData = pageGraphLd(graphNodes)

  const matchingCategories = SERVICE_TO_PROJECT_CATEGORIES[slug] || []
  const relatedProjects = getProjects()
    .filter((p) => matchingCategories.includes(p.category))
    .slice(0, 3)

  const allServices = getServices()
  const subServices = pillar
    ? pillar.subServiceSlugs
        .map((s) => allServices.find((srv) => srv.slug === s))
        .filter((s): s is NonNullable<typeof s> => Boolean(s))
    : []

  const relatedPosts = getBlogPosts().slice(0, 2)
  const siblingServices = allServices
    .filter((s) => s.slug !== slug && !pillar?.subServiceSlugs.includes(s.slug))
    .slice(0, 3)

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#1E293B', backgroundColor: '#FFFDF5' }}>
      <Header />
      <JsonLd data={structuredData} />

      <main>
        <section style={{ padding: '32px 16px 56px', backgroundColor: '#FFFFFF', borderBottom: '2px solid #1E293B' }}>
          <div
            style={{
              width: '100%',
              maxWidth: '1560px',
              margin: '0 auto',
              padding: '0 6px',
              boxSizing: 'border-box',
            }}
          >
            <Breadcrumbs
              items={[
                { name: 'Services', href: '/services' },
                { name: data.title },
              ]}
              badge={
                <>
                  <Sparkles size={13} className="text-white" />
                  {pillar ? 'Core Vertical Hub' : 'Service Overview'}
                </>
              }
            />

            {/* Title and subtitle */}
            <h1
              style={{
                fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                fontSize: 'clamp(40px, 6.5vw, 76px)',
                fontWeight: 900,
                lineHeight: 1.05,
                marginBottom: '12px',
                color: '#1E293B',
                letterSpacing: '-1.5px',
              }}
            >
              {data.title}
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                fontSize: 'clamp(18px, 2.5vw, 24px)',
                fontWeight: 800,
                color: '#8B5CF6',
                marginBottom: '36px',
              }}
            >
              {data.subtitle}
            </p>

            {/* AEO Direct-Answer Block */}
            {answerBlock && (
              <DirectAnswerSection
                badge="DIRECT ANSWER"
                question={answerBlock.question}
                answer={answerBlock.answer}
                compact={true}
              />
            )}

            {/* Service Showcase Video Player (deferred metadata preload + poster for fast LCP) */}
            {data.videoUrl && (
              <div
                style={{
                  width: '100%',
                  height: 'clamp(260px, 45vw, 480px)',
                  position: 'relative',
                  border: '3px solid #1E293B',
                  borderRadius: '24px',
                  boxShadow: '8px 8px 0px 0px #1E293B',
                  marginBottom: '56px',
                  overflow: 'hidden',
                  backgroundColor: '#0F172A',
                }}
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  poster={data.image}
                  aria-label={`${data.title} showcase video`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                >
                  <source src={encodeURI(data.videoUrl)} type="video/mp4" />
                </video>
              </div>
            )}

            {/* Details Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
              {/* Philosophy & Deliverables */}
              <div
                className="sticker-card"
                style={{
                  padding: '36px 32px',
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #1E293B',
                  borderRadius: '24px',
                  boxShadow: '6px 6px 0px #1E293B',
                }}
              >
                <h2 style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '24px', fontWeight: 800, color: '#1E293B', marginBottom: '14px' }}>
                  How WexLogic Delivers {data.title}
                </h2>
                <div style={{ fontSize: '15px', lineHeight: 1.75, color: '#475569', marginBottom: '36px', fontWeight: 500 }}>
                  {data.desc}
                </div>

                <h2 style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '24px', fontWeight: 800, color: '#1E293B', marginBottom: '16px' }}>
                  What We Deliver
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {data.features.map((feature, i) => (
                    <li key={i} style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '15px', color: '#1E293B', fontWeight: 600 }}>
                      <CheckCircle2 size={18} className="text-[#8B5CF6] flex-shrink-0" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Workflow & Stack */}
              <div
                className="sticker-card"
                style={{
                  padding: '36px 32px',
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #1E293B',
                  borderRadius: '24px',
                  boxShadow: '6px 6px 0px #1E293B',
                }}
              >
                <h2 style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '24px', fontWeight: 800, color: '#1E293B', marginBottom: '20px' }}>
                  Modern Digital Workflow
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: stack.length > 0 ? '28px' : '0' }}>
                  {data.process.map((step, i) => (
                    <div
                      key={i}
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '2px solid #1E293B',
                        borderRadius: '16px',
                        padding: '16px 20px',
                        display: 'flex',
                        gap: '16px',
                        alignItems: 'center',
                        boxShadow: '3px 3px 0px #CBD5E1',
                      }}
                    >
                      <div
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          backgroundColor: i % 2 === 0 ? '#FBBF24' : '#F472B6',
                          color: '#1E293B',
                          border: '1.5px solid #1E293B',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                          fontSize: '15px',
                          fontWeight: 900,
                          flexShrink: 0,
                        }}
                      >
                        0{i + 1}
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#1E293B' }}>{step}</div>
                    </div>
                  ))}
                </div>

                {stack.length > 0 && (
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                        fontSize: '16px',
                        fontWeight: 800,
                        color: '#1E293B',
                        marginBottom: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <Layers size={16} className="text-[#8B5CF6]" aria-hidden="true" />
                      <span>Tech &amp; Execution Stack</span>
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {stack.map((tech) => (
                        <span
                          key={tech}
                          style={{
                            fontSize: '12px',
                            fontWeight: 700,
                            color: '#1E293B',
                            backgroundColor: '#FEFCE8',
                            border: '1.5px solid #1E293B',
                            borderRadius: '9999px',
                            padding: '4px 12px',
                            boxShadow: '2px 2px 0px #1E293B',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Pricing Tiers */}
            {data.pricing && data.pricing.length > 0 && (
              <div style={{ marginTop: '48px' }}>
                <h2
                  style={{
                    fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                    fontSize: 'clamp(24px, 3vw, 32px)',
                    fontWeight: 900,
                    color: '#1E293B',
                    marginBottom: '20px',
                  }}
                >
                  {data.title} Pricing &amp; Packages
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                  {data.pricing.map((tier, idx) => (
                    <article
                      key={tier.name}
                      className="sticker-card"
                      style={{
                        padding: '28px',
                        backgroundColor: idx === 1 ? '#F5F3FF' : '#FFFFFF',
                        border: '2px solid #1E293B',
                        borderRadius: '20px',
                        boxShadow: '5px 5px 0px #1E293B',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', marginBottom: '16px' }}>
                          <h3 style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '20px', fontWeight: 800, margin: 0 }}>
                            {tier.name}
                          </h3>
                          <span
                            style={{
                              fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                              fontSize: '24px',
                              fontWeight: 900,
                              color: '#8B5CF6',
                            }}
                          >
                            {tier.price}
                          </span>
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {tier.features.map((feat) => (
                            <li key={feat} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, color: '#334155' }}>
                              <CheckCircle2 size={15} className="text-[#059669] flex-shrink-0" aria-hidden="true" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link href="/contact" className="candy-btn-secondary" style={{ alignSelf: 'flex-start', padding: '8px 18px', fontSize: '13px' }}>
                        <span>Get Started with {tier.name}</span>
                        <ArrowRight size={13} strokeWidth={2.5} />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Specialized Sub-Services when viewing a Pillar Hub */}
            {subServices.length > 0 && (
              <div style={{ marginTop: '48px' }}>
                <h2
                  style={{
                    fontFamily: 'var(--font-outfit), system-ui, sans-serif',
                    fontSize: 'clamp(22px, 2.8vw, 28px)',
                    fontWeight: 900,
                    color: '#1E293B',
                    marginBottom: '16px',
                  }}
                >
                  Specialized Services Included in {data.title}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                  {subServices.map((sub) => (
                    <Link
                      key={sub.slug}
                      href={`/services/${sub.slug}`}
                      className="sticker-card"
                      style={{
                        padding: '20px',
                        textDecoration: 'none',
                        color: '#1E293B',
                        backgroundColor: '#FFFFFF',
                        border: '2px solid #1E293B',
                        borderRadius: '16px',
                        boxShadow: '4px 4px 0px #1E293B',
                      }}
                    >
                      <div style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '17px', fontWeight: 800, marginBottom: '6px' }}>
                        {sub.title}
                      </div>
                      <p style={{ fontSize: '13.5px', color: '#475569', margin: '0 0 10px', lineHeight: 1.5 }}>
                        {sub.subtitle}
                      </p>
                      <span style={{ fontSize: '12px', fontWeight: 800, color: '#8B5CF6', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        View Pricing &amp; Scope <ArrowRight size={12} strokeWidth={2.5} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Internal Linking: Related Case Studies, Sibling Services & Guides */}
            <div
              style={{
                marginTop: '48px',
                padding: '28px',
                backgroundColor: '#FFFDF5',
                border: '2px solid #1E293B',
                borderRadius: '20px',
                boxShadow: '4px 4px 0px #1E293B',
              }}
            >
              <h2 style={{ fontFamily: 'var(--font-outfit), system-ui, sans-serif', fontSize: '22px', fontWeight: 900, marginBottom: '16px' }}>
                Related Case Studies &amp; Resources
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {pillar?.relatedCaseStudySlugs.map((csSlug) => (
                  <Link
                    key={csSlug}
                    href={`/case-studies/${csSlug}`}
                    className="candy-btn-primary"
                    style={{ padding: '7px 14px', fontSize: '12.5px' }}
                  >
                    <span>Vertical Case Study</span>
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </Link>
                ))}
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/work/${proj.slug}`}
                    className="candy-btn-secondary"
                    style={{ padding: '7px 14px', fontSize: '12.5px' }}
                  >
                    <span>Case Study: {proj.title}</span>
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </Link>
                ))}
                {siblingServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="candy-btn-secondary"
                    style={{ padding: '7px 14px', fontSize: '12.5px' }}
                  >
                    <span>Service: {srv.title}</span>
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </Link>
                ))}
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="candy-btn-secondary"
                    style={{ padding: '7px 14px', fontSize: '12.5px' }}
                  >
                    <span>Guide: {post.title}</span>
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '56px' }}>
              <Link href="/contact" className="candy-btn-primary" style={{ padding: '14px 36px', fontSize: '15px' }}>
                <span>Build {data.title} With WexLogic</span>
                <div
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    color: '#1E293B',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ArrowRight size={13} strokeWidth={3} />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Service-specific FAQ Section matching FAQPage JSON-LD */}
        {faqs.length > 0 && (
          <FAQSection
            faqs={faqs}
            titleLead={`${data.title}`}
            titleHighlight="FAQ"
            badge="FREQUENT QUESTIONS"
            defaultOpenIndex={0}
          />
        )}
      </main>

      <Footer />
    </div>
  )
}
