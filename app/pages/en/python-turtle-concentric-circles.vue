<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-concentric-circles/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw Concentric Circles in Python Turtle"
const DESC = "Concentric circles are a set of circles sharing one centre, each a bit larger. Loop, draw a circle, nudge back to the centre, grow the radius, and repeat."

const CODE = "import turtle as t\ns = 20\nfor i in range(0, 5):\n    t.circle(-s)\n    t.lt(90)\n    t.pu()\n    t.fd(10)\n    t.pd()\n    t.rt(90)\n    s = s + 10"
const BODY_HTML = "<p>Five circles share the same centre with radii growing by 10 each time (20, 30, 40, 50, 60). After each circle the turtle steps a little to realign before drawing the next, larger one.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\ns = 20\nfor i in range(0, 5):\n    t.circle(-s)\n    t.lt(90)\n    t.pu()\n    t.fd(10)\n    t.pd()\n    t.rt(90)\n    s = s + 10</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>s = 20</code> is the first radius.</li><li><code>for i in range(0, 5)</code> draws 5 circles.</li><li><code>t.circle(-s)</code> draws a circle of radius <code>s</code>.</li><li><code>t.pu()</code> / <code>t.fd(10)</code> / <code>t.pd()</code> nudge back toward the centre; <code>s = s + 10</code> grows the radius.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Draw one circle.</strong> <code>t.circle(-s)</code> draws a full circle of the current radius.</li><li><strong>Realign to the centre.</strong> A small pen-up move (<code>t.fd(10)</code>) repositions the turtle so the next circle stays centred.</li><li><strong>Grow and repeat.</strong> <code>s = s + 10</code> increases the radius, and the loop draws the next, larger circle around the same centre.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Forgetting to grow <code>s</code> — you redraw the same circle.</li><li>Skipping the realignment move — the circles drift off-centre.</li><li>Growing <code>s</code> too much — the rings stop looking concentric.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change <code>s = s + 10</code> to <code>+ 20</code>, or the loop to <code>range(0, 8)</code>, for more widely spaced or more numerous rings.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw concentric circles in Python turtle?</h3>\n          <p>Loop drawing <code>t.circle(radius)</code> while increasing the radius each time, nudging back to the centre between circles: <code>s = 20; for i in range(5): t.circle(-s); ...; s = s + 10</code>.</p>\n          <h3>How do I keep circles centred in turtle?</h3>\n          <p>After each circle, lift the pen and move a small amount to realign near the original centre before drawing the next, larger circle.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw concentric circles in Python turtle?","Loop drawing `t.circle(radius)` while increasing the radius each time, nudging back to the centre between circles: `s = 20; for i in range(5): t.circle(-s); ...; s = s + 10`."],["How do I keep circles centred in turtle?","After each circle, lift the pen and move a small amount to realign near the original centre before drawing the next, larger circle."]]
const STEPS = [{"name":"Draw one circle","text":"`t.circle(-s)` draws a full circle of the current radius.","pos":1},{"name":"Realign to the centre","text":"A small pen-up move (`t.fd(10)`) repositions the turtle so the next circle stays centred.","pos":2},{"name":"Grow and repeat","text":"`s = s + 10` increases the radius, and the loop draws the next, larger circle around the same centre.","pos":3}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-concentric-circles/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-73/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-concentric-circles/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">concentric circles</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
