import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import {
  ENGLISH_GROUPS,
  ENGLISH_HUB_PATH,
  ENGLISH_PAGES,
  EN_COUNTERPARTS,
  chineseCounterpartForEnglish,
  englishCounterpartForChinese,
  isEnglishPath
} from '../app/utils/englishCatalog.ts'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const ROUTES_FILE = join(ROOT, 'content-data', 'routes.json')
const SITE_FILE = join(ROOT, 'content-data', 'site.json')

test('English catalog covers every English landing page exactly once', () => {
  assert.equal(ENGLISH_GROUPS.reduce((total, group) => total + group.items.length, 0), 31)
  assert.equal(ENGLISH_PAGES.length, 31)
  assert.equal(new Set(ENGLISH_PAGES.map(page => page.path)).size, ENGLISH_PAGES.length)
  assert.equal(ENGLISH_PAGES.every(page => isEnglishPath(page.path)), true)
  assert.equal(ENGLISH_PAGES.every(page => page.path.startsWith('/en/python-turtle-')), true)

  for (const group of ENGLISH_GROUPS) {
    assert.ok(group.items.length > 0, `${group.id} should contain English pages`)
    for (const page of group.items) {
      const slug = page.path.split('/').filter(Boolean).pop()
      const sourceFile = join(ROOT, 'app', 'pages', 'en', `${slug}.vue`)
      assert.equal(existsSync(sourceFile), true, `${page.path} should have a Nuxt page source`)
    }
  }

  assert.equal(existsSync(join(ROOT, 'app', 'pages', 'en', 'index.vue')), true, '/en/ hub source should exist')
})

test('English hub and all English pages are prerendered and included in sitemap routes', () => {
  const routes = new Set(JSON.parse(readFileSync(ROUTES_FILE, 'utf8')))
  const site = JSON.parse(readFileSync(SITE_FILE, 'utf8'))
  const sitemapRoutes = new Set(site.sitemapRoutes)

  for (const path of [ENGLISH_HUB_PATH, ...ENGLISH_PAGES.map(page => page.path)]) {
    assert.equal(routes.has(path), true, `${path} should be in routes.json`)
    assert.equal(sitemapRoutes.has(path), true, `${path} should be in sitemapRoutes`)
  }
})

test('language switch resolves paired pages directly and uses safe fallbacks otherwise', () => {
  assert.equal(Object.keys(EN_COUNTERPARTS).length, 20)

  for (const [number, slug] of Object.entries(EN_COUNTERPARTS)) {
    const zhPath = `/turtle100-${number}/`
    const enPath = `/en/python-turtle-${slug}/`
    assert.equal(englishCounterpartForChinese(zhPath), enPath)
    assert.equal(chineseCounterpartForEnglish(enPath), zhPath)
    assert.ok(ENGLISH_PAGES.some(page => page.path === enPath), `${enPath} should be present in the English catalog`)
  }

  assert.equal(chineseCounterpartForEnglish('/en/python-turtle-heart/'), '/')
  assert.equal(englishCounterpartForChinese('/draw-circle/'), ENGLISH_HUB_PATH)
  assert.equal(englishCounterpartForChinese('/'), ENGLISH_HUB_PATH)
})
