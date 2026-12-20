import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'

import {
  buildProblemLearningLinks,
  buildSurroundingPosts,
  problemNumberFromUrl
} from '../app/utils/problem-links.js'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const site = JSON.parse(readFileSync(join(ROOT, 'content-data', 'site.json'), 'utf8'))

function getProblem(number) {
  return site.homePosts.find((post) => problemNumberFromUrl(post.url) === number)
}

test('all 113 problems have sequential numeric previous/next links', () => {
  const ordered = [...site.homePosts].sort(
    (left, right) => problemNumberFromUrl(left.url) - problemNumberFromUrl(right.url)
  )

  assert.equal(ordered.length, 113)
  assert.deepEqual(
    ordered.map((post) => problemNumberFromUrl(post.url)),
    Array.from({ length: 113 }, (_, index) => index + 1)
  )

  for (const post of ordered) {
    const number = problemNumberFromUrl(post.url)
    const links = buildSurroundingPosts(post, site.posts, site.homePosts)

    if (number === 1) {
      assert.deepEqual(links.map((link) => [link.to, link.description]), [
        ['/turtle100-2/', '下一篇']
      ])
    } else if (number === 113) {
      assert.deepEqual(links.map((link) => [link.to, link.description]), [
        ['/turtle100-112/', '上一篇']
      ])
    } else {
      assert.deepEqual(links.map((link) => [link.to, link.description]), [
        [`/turtle100-${number - 1}/`, '上一篇'],
        [`/turtle100-${number + 1}/`, '下一篇']
      ])
    }
  }
})

test('non-problem posts retain the original surrounding-post ordering', () => {
  const currentPost = site.posts.find((post) => post.url === '/draw-polygon/')
  assert.ok(currentPost, '/draw-polygon/ should exist')

  const index = site.posts.findIndex((post) => post.url === currentPost.url)
  const expected = []
  if (site.posts[index + 1]) {
    expected.push([site.posts[index + 1].url, '上一篇'])
  }
  if (site.posts[index - 1]) {
    expected.push([site.posts[index - 1].url, '下一篇'])
  }

  assert.deepEqual(
    buildSurroundingPosts(currentPost, site.posts, site.homePosts)
      .map((link) => [link.to, link.description]),
    expected
  )
})

test('non-problem pages do not receive problem learning links', () => {
  const currentPost = site.posts.find((post) => post.url === '/draw-circle/')
  assert.ok(currentPost, '/draw-circle/ should exist')

  assert.deepEqual(
    buildProblemLearningLinks(currentPost, site.homePosts, site.routes),
    { hubLinks: [], relatedProblems: [] }
  )
})

test('theme examples link to existing hubs and relevant peer problems', () => {
  const expectations = [
    {
      number: 25,
      hub: '/draw-multi-angle-star/',
      related: ['/turtle100-26/', '/turtle100-65/', '/turtle100-66/']
    },
    {
      number: 22,
      hub: '/draw-circle/',
      related: ['/turtle100-59/', '/turtle100-61/', '/turtle100-62/']
    },
    {
      number: 3,
      hub: '/draw-polygon/',
      related: ['/turtle100-16/', '/turtle100-40/']
    },
    {
      number: 48,
      hub: '/draw-polygon/',
      related: ['/turtle100-49/', '/turtle100-50/', '/turtle100-51/']
    },
    {
      number: 30,
      hub: '/category/turtle100/',
      related: ['/turtle100-1/', '/turtle100-2/', '/turtle100-24/']
    }
  ]

  for (const { number, hub, related } of expectations) {
    const post = getProblem(number)
    assert.ok(post, `problem ${number} should exist`)

    const links = buildProblemLearningLinks(post, site.homePosts, site.routes)
    assert.ok(links.hubLinks.some((link) => link.to === hub), `problem ${number} should link to ${hub}`)
    assert.ok(
      links.relatedProblems.some((link) => related.includes(link.to)),
      `problem ${number} should include a semantically related problem`
    )
  }
})

test('every problem learning link has a unique existing target and never links to itself', () => {
  const routeSet = new Set(site.routes)

  for (const post of site.homePosts) {
    const links = buildProblemLearningLinks(post, site.homePosts, site.routes)
    const surrounding = buildSurroundingPosts(post, site.posts, site.homePosts)
    const allLinks = [...links.hubLinks, ...links.relatedProblems]
    const surroundingTargets = new Set(surrounding.map((link) => link.to))
    const bodyTargets = new Set(
      [...String(post.content || '').matchAll(/<a\b[^>]*\bhref=["'](\/[^"'#?]*)["']/gi)]
        .map((match) => match[1])
    )

    assert.ok(allLinks.length >= 2, `${post.url} should have at least one hub and one learning link`)
    assert.equal(new Set(allLinks.map((link) => link.to)).size, allLinks.length, `${post.url} should not repeat targets`)

    for (const link of allLinks) {
      assert.notEqual(link.to, post.url, `${post.url} should not link to itself`)
      assert.equal(surroundingTargets.has(link.to), false, `${post.url} should not repeat a previous/next target`)
      assert.equal(bodyTargets.has(link.to), false, `${post.url} should not repeat an existing body link`)
      assert.equal(routeSet.has(link.to), true, `${post.url} links to missing route ${link.to}`)
      assert.ok(link.title && link.description, `${link.to} should have crawlable anchor text`)
    }

    for (const link of links.relatedProblems) {
      assert.match(link.to, /^\/turtle100-\d+\/$/, `${post.url} related links should stay within the problem set`)
    }
  }
})
