import { getBlogPosts, getProjects, getServices } from '@/lib/db'
import { BRAND, BRAND_DESCRIPTION, CONTACT, SAME_AS, SERVICE_AREAS, SITE_URL } from '@/lib/seo'

// llms.txt (https://llmstxt.org): a plain-text summary of the site that AI
// assistants such as ChatGPT, Claude, Perplexity and Gemini can read quickly.
export const dynamic = 'force-static'

export function GET() {
  const services = getServices()
  const projects = getProjects()
  const posts = getBlogPosts()

  const body = [
    `# ${BRAND}`,
    '',
    `> ${BRAND_DESCRIPTION}`,
    '',
    `${BRAND} (also written "Wex Logic") is a social media marketing and web development agency based in ${CONTACT.region}, India, working with clients across India and abroad.`,
    '',
    '## What WexLogic does',
    ...SERVICE_AREAS.map(s => `- ${s}`),
    '',
    '## Contact',
    `- Website: ${SITE_URL}`,
    `- Email: ${CONTACT.email}`,
    `- Phone / WhatsApp: ${CONTACT.phone}`,
    `- Contact page: ${SITE_URL}/contact`,
    ...SAME_AS.map(u => `- Profile: ${u}`),
    '',
    '## Services',
    ...services.map(s => `- [${s.title}](${SITE_URL}/services/${s.slug}): ${s.subtitle || s.desc.slice(0, 140)}`),
    '',
    '## Work',
    ...projects.map(p => `- [${p.title}](${SITE_URL}/work/${p.slug}): ${p.category}`),
    '',
    '## Blog',
    ...posts.map(p => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`),
    '',
  ].join('\n')

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
