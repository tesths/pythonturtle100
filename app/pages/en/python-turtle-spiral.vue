<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-spiral/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Spiral in Python Turtle"
const DESC = "A spiral in Python turtle is a loop whose radius grows every iteration. Here is a compact spiral made from expanding arcs, plus how to tune the growth to get tighter or looser spirals."

const CODE = "import turtle as t\ns = 10\nfor i in range(0, 100):\n    t.circle(s, 10)\n    s = s + 1"
const BODY_HTML = "<p>This spiral draws a series of arcs, each slightly larger than the last. Growing the radius every step makes the curve wind outward into a spiral.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\ns = 10\nfor i in range(0, 100):\n    t.circle(s, 10)\n    s = s + 1</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>s = 10</code> is the starting radius.</li><li><code>for i in range(0, 100)</code> draws 100 arc segments.</li><li><code>t.circle(s, 10)</code> draws a short 10° arc of radius <code>s</code>.</li><li><code>s = s + 1</code> grows the radius each step — that is what turns arcs into a spiral.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Start small.</strong> The radius starts at 10 pixels.</li><li><strong>Draw a short arc.</strong> <code>t.circle(s, 10)</code> draws only 10 degrees of a circle, so each piece is a small curved segment.</li><li><strong>Grow the radius.</strong> <code>s = s + 1</code> increases the radius after every segment, so each arc is a little bigger and the path spirals outward.</li><li><strong>Repeat.</strong> 100 iterations trace a smooth spiral.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Forgetting to increase <code>s</code> — you draw a plain circle, not a spiral.</li><li>Increasing <code>s</code> too fast — the spiral opens up too quickly.</li><li>Using a large arc angle (e.g. 90°) — the segments look blocky.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change <code>s = s + 1</code> to <code>s = s + 0.5</code> for a tighter spiral, or <code>+ 2</code> for a looser one. Try changing the arc angle in <code>t.circle(s, 10)</code> to 5 or 20.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a spiral in Python turtle?</h3>\n          <p>Loop many times drawing a short arc and increasing the radius each iteration, e.g. <code>s = 10; for i in range(100): t.circle(s, 10); s = s + 1</code>.</p>\n          <h3>How do I make the spiral tighter or looser?</h3>\n          <p>Change how much the radius grows each step. A smaller increase (like +0.5) gives a tighter spiral; a larger increase gives a looser, faster-widening one.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a spiral in Python turtle?","Loop many times drawing a short arc and increasing the radius each iteration, e.g. `s = 10; for i in range(100): t.circle(s, 10); s = s + 1`."],["How do I make the spiral tighter or looser?","Change how much the radius grows each step. A smaller increase (like +0.5) gives a tighter spiral; a larger increase gives a looser, faster-widening one."]]
const STEPS = [{"name":"Start small","text":"The radius starts at 10 pixels.","pos":1},{"name":"Draw a short arc","text":"`t.circle(s, 10)` draws only 10 degrees of a circle, so each piece is a small curved segment.","pos":2},{"name":"Grow the radius","text":"`s = s + 1` increases the radius after every segment, so each arc is a little bigger and the path spirals outward.","pos":3},{"name":"Repeat","text":"100 iterations trace a smooth spiral.","pos":4}]

// Build an English table of contents from the body's h2/h3 headings (uses their existing ids).
const TOC = (() => {
  const out: { label: string; id: string; to: string; depth: number }[] = []
  const re = /<h([23])\b[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/gi
  let m
  while ((m = re.exec(BODY_HTML)) !== null) {
    const id = m[2] || ''
    const label = (m[3] || '').replace(/<[^>]+>/g,'').replace(/^#+\s*/,'').trim()
    if (label && id) out.push({ label, id, to: '#' + id, depth: Number(m[1]) - 2 })
  }
  return out
})()

useSeoMeta({
  titleTemplate: '',
  title: TITLE,
  description: DESC,
  ogTitle: TITLE,
  ogDescription: DESC,
  ogType: 'article',
  ogUrl: canonicalUrl,
  ogImage,
  twitterCard: 'summary_large_image',
  twitterTitle: TITLE,
  twitterDescription: DESC,
  twitterImage: ogImage
})

useHead({
  htmlAttrs: { lang: 'en' },
  link: [
    { rel: 'canonical', href: canonicalUrl },
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-spiral/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-72/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-spiral/" }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: TITLE,
        description: DESC,
        totalTime: 'PT3M',
        estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
        tool: [{ '@type': 'HowToTool', name: 'Python 3 with the turtle module' }],
        step: STEPS.map((st: any) => ({ '@type': 'HowToStep', name: st.name, text: st.text, position: st.pos }))
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } }))
      })
    }
  ]
})
</script>

<template>
  <UContainer>
    <UPage>
      <template #right>
        <DocsToc v-if="TOC.length" :links="TOC" lang="en" />
      </template>

      <div>
        <UPageHeader
          headline="Python turtle · drawing tutorial"
          :title="TITLE"
          :description="DESC"
          class="docs-post-header"
        >
          <template #links>
            <UBadge color="neutral" variant="subtle" icon="i-lucide-calendar-days">
              2026-12-06
            </UBadge>
            <UBadge color="neutral" variant="outline" icon="i-lucide-tag">
              tutorial
            </UBadge>
          </template>
        </UPageHeader>

        <UPageBody class="docs-post-body">
          <PostContent :html="BODY_HTML" />

          <TurtleRunner :code="CODE" title="Python turtle example" lang="en" />

          <div class="post-tags">
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">python</UBadge>
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">turtle</UBadge>
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">spiral</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
