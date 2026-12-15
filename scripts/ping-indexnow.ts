import fs from 'node:fs'
import path from 'node:path'

interface SlugItem {
  slug: string
}

const SITE_URL = 'https://www.wexlogic.com'
const HOST = 'www.wexlogic.com'
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIndex = trimmed.indexOf('=')
    if (eqIndex === -1) continue
    const key = trimmed.slice(0, eqIndex).trim()
    const rawVal = trimmed.slice(eqIndex + 1).trim()
    const val = rawVal.replace(/^['"]|['"]$/g, '')
    if (!(key in process.env)) {
      process.env[key] = val
    }
  }
}

function readJsonSlugs(relativePath: string): string[] {
  const fullPath = path.join(process.cwd(), relativePath)
  const items = JSON.parse(fs.readFileSync(fullPath, 'utf8')) as SlugItem[]
  return items.map((item) => item.slug).filter(Boolean)
}

function readTsSlugs(relativePath: string): string[] {
  const fullPath = path.join(process.cwd(), relativePath)
  const source = fs.readFileSync(fullPath, 'utf8')
  const matches = source.matchAll(/slug:\s*['"]([a-z0-9-]+)['"]/g)
  return Array.from(new Set(Array.from(matches, (m) => m[1])))
}

function collectPublicUrls(): string[] {
  const staticPaths = [
    '/',
    '/services',
    '/work',
    '/case-studies',
    '/blog',
    '/insights',
    '/contact',
    '/privacy-policy',
    '/cookies',
    '/terms',
  ]

  const pillarPaths = readTsSlugs('data/pillars.ts').map((slug) => `/services/${slug}`)
  const servicePaths = readJsonSlugs('data/services.json').map((slug) => `/services/${slug}`)
  const workPaths = readJsonSlugs('data/work.json').map((slug) => `/work/${slug}`)
  const caseStudyPaths = readTsSlugs('data/case-studies.ts').map((slug) => `/case-studies/${slug}`)
  const blogPaths = readJsonSlugs('data/blog.json').map((slug) => `/blog/${slug}`)
  const insightPaths = readTsSlugs('data/insights.ts').map((slug) => `/insights/${slug}`)

  const uniquePaths = Array.from(
    new Set([
      ...staticPaths,
      ...pillarPaths,
      ...servicePaths,
      ...workPaths,
      ...caseStudyPaths,
      ...blogPaths,
      ...insightPaths,
    ])
  )

  return uniquePaths.map((p) => (p === '/' ? SITE_URL : `${SITE_URL}${p}`))
}

async function main() {
  loadEnvFile(path.join(process.cwd(), '.env'))
  loadEnvFile(path.join(process.cwd(), '.env.local'))

  const dryRun = process.argv.includes('--dry-run')
  const key = (process.env.INDEXNOW_KEY || '').trim()
  const urlList = collectPublicUrls()

  if (!dryRun) {
    if (!key) {
      console.error('Error: INDEXNOW_KEY is not set in .env or environment variables.')
      console.error('Generate a 32-char hex key, set INDEXNOW_KEY in .env, deploy, and re-run `npm run indexnow`.')
      process.exit(1)
    }
    if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) {
      console.error('Error: INDEXNOW_KEY must be 8–128 alphanumeric or hyphen characters.')
      process.exit(1)
    }
  }

  const payload = {
    host: HOST,
    key: key || '[INDEXNOW_KEY_PLACEHOLDER]',
    keyLocation: `${SITE_URL}/${key || '[INDEXNOW_KEY_PLACEHOLDER]'}.txt`,
    urlList,
  }

  if (dryRun) {
    console.log(`IndexNow dry-run: ${urlList.length} URLs prepared.`)
    console.log(JSON.stringify(payload, null, 2))
    return
  }

  console.log(`Submitting ${urlList.length} URLs to IndexNow (${INDEXNOW_ENDPOINT})...`)
  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const body = await response.text()
    console.error(`IndexNow submission failed (${response.status} ${response.statusText}): ${body}`)
    process.exit(1)
  }

  console.log(`IndexNow accepted ${urlList.length} URLs (HTTP ${response.status}).`)
}

main().catch((err) => {
  console.error('IndexNow error:', err)
  process.exit(1)
})
