import { MetadataRoute } from 'next'
import { getBlogPosts, getServices, getProjects } from '@/lib/db'
import { getPillars } from '@/data/pillars'
import { getCaseStudies } from '@/data/case-studies'
import { getInsights } from '@/data/insights'
import { CONTENT_UPDATED_ISO, SITE_URL, isoDate } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const defaultUpdated = new Date(CONTENT_UPDATED_ISO)

  const PRIORITY: Record<string, number> = {
    '': 1.0,
    '/services': 0.9,
    '/work': 0.9,
    '/case-studies': 0.9,
    '/insights': 0.85,
    '/contact': 0.9,
    '/blog': 0.8,
  }

  const staticRoutes = [
    '',
    '/services',
    '/work',
    '/case-studies',
    '/blog',
    '/insights',
    '/contact',
    '/privacy-policy',
    '/cookies',
    '/terms',
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: defaultUpdated,
    changeFrequency: (route in PRIORITY ? 'weekly' : 'yearly') as 'weekly' | 'yearly',
    priority: PRIORITY[route] ?? 0.3,
  }))

  try {
    const pillars = getPillars().map((pillar) => ({
      url: `${SITE_URL}/services/${pillar.slug}`,
      lastModified: defaultUpdated,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }))

    const services = getServices().map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified: defaultUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    }))

    const caseStudies = getCaseStudies().map((study) => {
      const parsed = isoDate(study.publishedAt)
      return {
        url: `${SITE_URL}/case-studies/${study.slug}`,
        lastModified: parsed ? new Date(parsed) : defaultUpdated,
        changeFrequency: 'monthly' as const,
        priority: 0.85,
      }
    })

    const projects = getProjects().map((project) => ({
      url: `${SITE_URL}/work/${project.slug}`,
      lastModified: defaultUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    }))

    const insights = getInsights().map((article) => {
      const parsed = isoDate(article.updatedAt || article.publishedAt)
      return {
        url: `${SITE_URL}/insights/${article.slug}`,
        lastModified: parsed ? new Date(parsed) : defaultUpdated,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      }
    })

    const blogs = getBlogPosts().map((post) => {
      const parsed = post.date ? isoDate(post.date) : undefined
      return {
        url: `${SITE_URL}/blog/${post.slug}`,
        lastModified: parsed ? new Date(parsed) : defaultUpdated,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }
    })

    return [...staticRoutes, ...pillars, ...services, ...caseStudies, ...projects, ...insights, ...blogs]
  } catch {
    return staticRoutes
  }
}
