import { MetadataRoute } from 'next'
import { getBlogPosts, getServices, getProjects } from '@/lib/db'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://wexlogic.com'

  // Static routes: main pages first, legal pages last
  const PRIORITY: Record<string, number> = { '': 1.0, '/services': 0.9, '/work': 0.9, '/contact': 0.9, '/blog': 0.8 }
  const routes = ['', '/services', '/work', '/blog', '/contact', '/privacy-policy', '/cookies', '/terms'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route in PRIORITY ? 'weekly' : 'yearly') as 'weekly' | 'yearly',
    priority: PRIORITY[route] ?? 0.3,
  }))

  // Dynamic routes
  try {
    const blogs = getBlogPosts().map((post) => {
      // Parse or default date
      let postDate = new Date()
      if (post.date) {
        const parsed = Date.parse(post.date)
        if (!isNaN(parsed)) {
          postDate = new Date(parsed)
        }
      }
      return {
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: postDate,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }
    })

    const services = getServices().map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

    const projects = getProjects().map((project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

    return [...routes, ...blogs, ...services, ...projects]
  } catch (e) {
    return routes
  }
}
