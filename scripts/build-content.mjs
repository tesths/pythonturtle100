import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { basename, join, relative } from 'node:path'
import { marked } from 'marked'
import markedKatex from 'marked-katex-extension'
import { parse as parseYaml } from 'yaml'
import siteConfig from '../site.config.mjs'

marked.use(markedKatex({
  throwOnError: false,
  nonStandard: true
}))

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const POSTS_DIR = join(ROOT, 'content', 'posts')
const TAXONOMY_FILE = join(ROOT, 'content', 'taxonomy_terms.json')
const OUT_DIR = join(ROOT, 'content-data')
const POST_DETAILS_DIR = join(OUT_DIR, 'posts')

function ensureDir(path) {
  mkdirSync(path, { recursive: true })
}

function listMarkdown(dir) {
  if (!existsSync(dir)) return []

  return readdirSync(dir)
    .filter((file) => file.endsWith('.md') && !file.startsWith('_'))
    .map((file) => join(dir, file))
}

function parseFrontMatter(text) {
  const yamlMatch = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (yamlMatch) {
    return {
      data: parseYaml(yamlMatch[1]) || {},
      body: yamlMatch[2].trim()
    }
  }

  return { data: {}, body: text }
}

function renderMarkdown(body) {
  return marked.parse(String(body || ''), {
    gfm: true,
    breaks: false,
    async: false
  })
}

function stripHtml(html) {
  return html
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

function decodeEntities(text) {
  return String(text || '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
}

function extractFirstImageSrc(html) {
  const match = String(html || '').match(/<img\b[^>]*\bsrc=(['"])(.*?)\1[^>]*>/i)
  if (!match) return ''

  const src = decodeEntities(match[2]).trim()
  if (!src) return ''
  if (src.startsWith('data:')) return ''
  return src
}

function resolveThumbnail(data, body) {
  return data.thumbnail || extractFirstImageSrc(body) || ''
}

function makeSummary(html) {
  const text = stripHtml(html)
  return text.length > 120 ? `${text.slice(0, 120)}...` : text
}

function normalizePath(url) {
  if (!url || url === '/') return '/'
  const noHash = String(url).split('#')[0].split('?')[0]
  return noHash.startsWith('/') ? noHash : `/${noHash}`
}

function siteUrl(pathname) {
  const normalized = normalizePath(pathname)
  return normalized === '/' ? `${siteConfig.url}/` : `${siteConfig.url}${normalized}`
}

function xmlEscape(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function toRfc2822(value) {
  if (!value) return new Date().toUTCString()
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? new Date().toUTCString() : date.toUTCString()
}

function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toISOString()
}

function buildSitemapXml(entries) {
  const body = entries
    .map(({ loc, lastmod }) => {
      const lines = ['  <url>', `    <loc>${xmlEscape(loc)}</loc>`]
      if (lastmod) lines.push(`    <lastmod>${xmlEscape(lastmod)}</lastmod>`)
      lines.push('  </url>')
      return lines.join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
}

function buildRssXml(posts) {
  const items = posts
    .map((post) => {
      const categoriesXml = [...post.categories, ...post.tags]
        .map((value) => `    <category>${xmlEscape(value)}</category>`)
        .join('\n')
      return [
        '  <item>',
        `    <title>${xmlEscape(post.title)}</title>`,
        `    <link>${xmlEscape(siteUrl(post.url))}</link>`,
        `    <guid isPermaLink="true">${xmlEscape(siteUrl(post.url))}</guid>`,
        `    <pubDate>${xmlEscape(toRfc2822(post.date || post.lastmod))}</pubDate>`,
        `    <description>${xmlEscape(post.summary)}</description>`,
        categoriesXml,
        '  </item>'
      ]
        .filter(Boolean)
        .join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0">\n<channel>\n  <title>${xmlEscape(siteConfig.title)}</title>\n  <link>${xmlEscape(`${siteConfig.url}/`)}</link>\n  <description>${xmlEscape(siteConfig.description)}</description>\n  <language>zh-CN</language>\n  <lastBuildDate>${xmlEscape(toRfc2822(posts[0]?.date || posts[0]?.lastmod))}</lastBuildDate>\n${items}\n</channel>\n</rss>\n`
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${siteConfig.url}/sitemap.xml
`
}

function slugFromUrl(url) {
  return normalizePath(url).replace(/^\/|\/$/g, '')
}

function slugifyHeading(text, fallback) {
  const normalized = String(text || '')
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
  return normalized || fallback
}

function enhanceHtml(html) {
  const toc = []
  const usedIds = new Map()
  let headingIndex = 0

  const withCodePanels = html.replace(/<pre([^>]*)>([\s\S]*?)<\/pre>/gi, (_, attrs, code) => {
    return `<div class="nuxt-code-panel" data-code-panel><div class="nuxt-code-toolbar"><span>Python</span><button type="button" data-copy-code>复制</button></div><pre${attrs}>${code}</pre></div>`
  })

  const content = withCodePanels.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (match, level, attrs, inner) => {
    headingIndex += 1
    const label = decodeEntities(stripHtml(inner)).replace(/^#+\s*/, '').trim()
    const baseId = slugifyHeading(label, `section-${headingIndex}`)
    const count = usedIds.get(baseId) || 0
    usedIds.set(baseId, count + 1)
    const id = count ? `${baseId}-${count + 1}` : baseId
    const cleanAttrs = attrs.replace(/\s+id=(["']).*?\1/i, '')

    toc.push({
      label,
      id,
      to: `#${id}`,
      depth: Number(level) - 2
    })

    return `<h${level}${cleanAttrs} id="${id}"><a class="heading-anchor" href="#${id}" aria-hidden="true">#</a>${inner}</h${level}>`
  })

  return { content, toc }
}

function termKey(name) {
  return String(name || '').trim()
}

function readTaxonomy() {
  if (!existsSync(TAXONOMY_FILE)) {
    throw new Error(`Missing taxonomy file: ${TAXONOMY_FILE}`)
  }

  const taxonomy = JSON.parse(readFileSync(TAXONOMY_FILE, 'utf8'))
  if (!Array.isArray(taxonomy.categories) || !Array.isArray(taxonomy.tags)) {
    throw new Error('Taxonomy must contain categories and tags arrays')
  }
  return taxonomy
}

function toListPost(post) {
  const { content: _content, toc: _toc, ...summary } = post
  return summary
}

function groupByYear(posts) {
  const map = new Map()
  for (const post of posts) {
    const year = post.date ? String(post.date).slice(0, 4) : '未注明'
    if (!map.has(year)) map.set(year, [])
    map.get(year).push(post)
  }
  return [...map.entries()]
    .sort(([a], [b]) => String(b).localeCompare(String(a)))
    .map(([year, items]) => ({ year, count: items.length, posts: items }))
}

function paginateRoutes(baseUrl, totalItems, pageSize = 12) {
  const totalPages = Math.ceil(totalItems / pageSize)
  const routes = []
  for (let page = 2; page <= totalPages; page += 1) {
    routes.push(normalizePath(`${baseUrl}page/${page}/`))
  }
  return routes
}

function isPaginatedRoute(route) {
  return /\/page\/\d+\/$/.test(route)
}

function isTagRoute(route) {
  return route === '/tag/' || route.startsWith('/tag/')
}

function isArchiveRoute(route) {
  return route === '/archives/' || route.startsWith('/archives/page/')
}

function isSitemapRoute(route) {
  if (isPaginatedRoute(route)) return false
  if (isTagRoute(route)) return false
  if (isArchiveRoute(route)) return false
  return true
}

ensureDir(OUT_DIR)
rmSync(POST_DETAILS_DIR, { recursive: true, force: true })
ensureDir(POST_DETAILS_DIR)

const taxonomy = readTaxonomy()
const categoriesByName = new Map(taxonomy.categories.map((item) => [termKey(item.name), item]))
const tagsByName = new Map(taxonomy.tags.map((item) => [termKey(item.name), item]))

const postsByUrl = new Map()
const postFiles = listMarkdown(POSTS_DIR)
if (!postFiles.length) {
  throw new Error(`No publishable Markdown sources found in ${POSTS_DIR}`)
}

for (const file of postFiles) {
  const { data, body } = parseFrontMatter(readFileSync(file, 'utf8'))
  if (data.draft === true) continue

  const fallbackSlug = basename(file, '.md')
  const url = normalizePath(data.url || `/${data.slug || fallbackSlug}/`)
  const slug = data.slug || slugFromUrl(url)
  const categories = Array.isArray(data.categories) ? data.categories : []
  const tags = Array.isArray(data.tags) ? data.tags : []
  const unknownCategories = categories.filter((name) => !categoriesByName.has(termKey(name)))
  const unknownTags = tags.filter((name) => !tagsByName.has(termKey(name)))
  if (unknownCategories.length || unknownTags.length) {
    throw new Error(`Unknown taxonomy in ${relative(ROOT, file)}: categories=[${unknownCategories.join(', ')}], tags=[${unknownTags.join(', ')}]`)
  }

  const renderedBody = renderMarkdown(body)
  const { content, toc } = enhanceHtml(renderedBody)
  if (postsByUrl.has(url)) {
    throw new Error(`Duplicate post URL ${url}: ${postsByUrl.get(url).sourceFile} and ${relative(ROOT, file)}`)
  }

  postsByUrl.set(url, {
    id: data.id || slug,
    title: data.title || slug || fallbackSlug,
    date: data.date || '',
    lastmod: data.lastmod || data.date || '',
    author: data.author || '',
    url,
    slug,
    contentFile: `${slug}.json`,
    sourceFile: relative(ROOT, file),
    categories,
    tags,
    thumbnail: resolveThumbnail(data, renderedBody),
    // 专题页等非题目页可选：在 frontmatter 里用 runnerCode 提供一段完整可运行的 turtle 代码，
    // 用于在这些高意图落地页展示「在线运行」模块（题目页则从正文最后一个代码块自动取）。
    runnerCode: typeof data.runnerCode === 'string' ? data.runnerCode : '',
    content,
    toc,
    summary: data.description || data.summary || makeSummary(renderedBody)
  })
}

const posts = [...postsByUrl.values()]
  .sort((a, b) => String(b.date).localeCompare(String(a.date)))

// 首页只展示「海龟绘图 100 题」并按题号 1、2、3……升序排列。
function problemNumber(post) {
  const match = String(post.url).match(/^\/turtle100-(\d+)\/$/)
  return match ? Number(match[1]) : Number.POSITIVE_INFINITY
}

const homePosts = posts
  .filter((post) => Number.isFinite(problemNumber(post)))
  .sort((left, right) => problemNumber(left) - problemNumber(right))

for (const post of posts) {
  writeFileSync(join(POST_DETAILS_DIR, post.contentFile), `${JSON.stringify({
    content: post.content,
    toc: post.toc
  }, null, 2)}\n`)
}

const postsByCategory = new Map()
const postsByTag = new Map()
for (const post of posts) {
  for (const category of post.categories) {
    const key = termKey(category)
    if (!postsByCategory.has(key)) postsByCategory.set(key, [])
    postsByCategory.get(key).push(toListPost(post))
  }
  for (const tag of post.tags) {
    const key = termKey(tag)
    if (!postsByTag.has(key)) postsByTag.set(key, [])
    postsByTag.get(key).push(toListPost(post))
  }
}

const categoryOrder = new Map([
  ['海龟绘图 100 题', 0],
  ['海龟绘图详解', 1],
  ['常用方法索引', 2],
  ['常用工具', 3]
])

const categories = taxonomy.categories
  .map((item) => {
    const categoryPosts = postsByCategory.get(termKey(item.name)) || []
    return {
      ...item,
      count: categoryPosts.length
    }
  })
  .sort((left, right) => (categoryOrder.get(left.name) ?? 99) - (categoryOrder.get(right.name) ?? 99))

const tags = taxonomy.tags.map((item) => {
  const tagPosts = postsByTag.get(termKey(item.name)) || []
  return {
    ...item,
    count: tagPosts.length
  }
})

const paginationSize = 12
const paginationRoutes = [
  ...paginateRoutes('/', homePosts.length, paginationSize),
  ...paginateRoutes('/posts/', posts.length, paginationSize),
  ...paginateRoutes('/archives/', posts.length, paginationSize),
  ...categories.flatMap((item) => paginateRoutes(item.url, item.count, paginationSize)),
  ...tags.flatMap((item) => paginateRoutes(item.url, item.count, paginationSize))
]

const routes = [
  '/',
  '/posts/',
  '/category/',
  '/tag/',
  '/archives/',
  // English landing pages (hand-built Vue pages, not content posts).
  '/en/',
  '/en/python-turtle-colors/',
  '/en/python-turtle-square/',
  '/en/python-turtle-triangle/',
  '/en/python-turtle-star/',
  '/en/python-turtle-circle/',
  '/en/python-turtle-spiral/',
  '/en/python-turtle-hexagon/',
  '/en/python-turtle-pentagon/',
  '/en/python-turtle-rectangle/',
  '/en/python-turtle-rocket/',
  '/en/python-turtle-cross/',
  '/en/python-turtle-dotted-line/',
  '/en/python-turtle-six-point-star/',
  '/en/python-turtle-spiral-square/',
  '/en/python-turtle-flower/',
  '/en/python-turtle-butterfly/',
  '/en/python-turtle-umbrella/',
  '/en/python-turtle-staircase/',
  '/en/python-turtle-branch/',
  '/en/python-turtle-fan/',
  '/en/python-turtle-concentric-circles/',
  '/en/python-turtle-code/',
  '/en/python-turtle-christmas-tree/',
  '/en/python-turtle-snowflake/',
  '/en/python-turtle-pumpkin/',
  '/en/python-turtle-heart/',
  '/en/python-turtle-snowman/',
  '/en/python-turtle-cheatsheet/',
  '/en/python-turtle-write/',
  '/en/python-turtle-speed/',
  '/en/python-turtle-image-to-code/',
  ...posts.map((post) => post.url),
  ...categories.map((item) => item.url),
  ...tags.map((item) => item.url),
  ...paginationRoutes
].map(normalizePath)

const duplicateRoutes = routes.filter((route, index) => routes.indexOf(route) !== index)
if (duplicateRoutes.length) {
  throw new Error(`Duplicate generated routes: ${[...new Set(duplicateRoutes)].join(', ')}`)
}

const sitemapRoutes = routes.filter(isSitemapRoute)
const sitemapEntries = [...new Map(sitemapRoutes.map((route) => [route, { loc: siteUrl(route), lastmod: '' }])).values()]
// Hand-built English landing pages get an explicit lastmod so crawlers see freshness.
const handBuiltLastmod = {
  '/en/': '2026-12-28',
  '/en/python-turtle-code/': '2026-12-28',
  '/en/python-turtle-flower/': '2026-12-28',
  '/en/python-turtle-image-to-code/': '2026-12-28',
  '/en/python-turtle-colors/': '2026-12-06'
}
for (const slugRoute of [
  '/en/python-turtle-square/', '/en/python-turtle-triangle/', '/en/python-turtle-star/',
  '/en/python-turtle-circle/', '/en/python-turtle-spiral/', '/en/python-turtle-hexagon/',
  '/en/python-turtle-pentagon/', '/en/python-turtle-rectangle/', '/en/python-turtle-rocket/',
  '/en/python-turtle-cross/', '/en/python-turtle-dotted-line/', '/en/python-turtle-six-point-star/',
  '/en/python-turtle-spiral-square/', '/en/python-turtle-butterfly/',
  '/en/python-turtle-umbrella/', '/en/python-turtle-staircase/', '/en/python-turtle-branch/',
  '/en/python-turtle-fan/', '/en/python-turtle-concentric-circles/'
]) handBuiltLastmod[slugRoute] = '2026-12-06'
for (const slugRoute of [
  '/en/python-turtle-christmas-tree/',
  '/en/python-turtle-snowflake/', '/en/python-turtle-pumpkin/',
  '/en/python-turtle-heart/'
]) handBuiltLastmod[slugRoute] = '2026-12-11'
for (const slugRoute of [
  '/en/python-turtle-snowman/', '/en/python-turtle-cheatsheet/',
  '/en/python-turtle-write/', '/en/python-turtle-speed/'
]) handBuiltLastmod[slugRoute] = '2026-12-12'
for (const entry of sitemapEntries) {
  const routePath = normalizePath(new URL(entry.loc).pathname)
  const post = posts.find((item) => item.url === routePath)
  if (post) entry.lastmod = formatDate(post.lastmod || post.date)
  else if (handBuiltLastmod[routePath]) entry.lastmod = handBuiltLastmod[routePath]
}
const sitemapXml = buildSitemapXml(sitemapEntries)
const rssXml = buildRssXml(posts.slice(0, 20))
const robotsTxt = buildRobotsTxt()

const site = {
  ...siteConfig,
  posts: posts.map(toListPost),
  homePosts: homePosts.map(toListPost),
  categories,
  tags,
  archives: groupByYear(posts.map(toListPost)).map(({ year, count }) => ({ year, count })),
  routes,
  sitemapRoutes
}

writeFileSync(join(OUT_DIR, 'site.json'), `${JSON.stringify(site, null, 2)}\n`)
writeFileSync(join(OUT_DIR, 'routes.json'), `${JSON.stringify(routes, null, 2)}\n`)
writeFileSync(join(ROOT, 'public', 'sitemap.xml'), sitemapXml)
writeFileSync(join(ROOT, 'public', 'rss.xml'), rssXml)
writeFileSync(join(ROOT, 'public', 'robots.txt'), robotsTxt)

console.log(JSON.stringify({
  posts: posts.length,
  categories: categories.length,
  tags: tags.length,
  routes: routes.length,
  out: join(OUT_DIR, 'site.json'),
  sitemap: join(ROOT, 'public', 'sitemap.xml'),
  rss: join(ROOT, 'public', 'rss.xml'),
  robots: join(ROOT, 'public', 'robots.txt'),
  siteUrl: siteConfig.url
}, null, 2))
