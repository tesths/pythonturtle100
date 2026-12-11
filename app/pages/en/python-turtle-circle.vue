<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-circle/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Circle in Python Turtle"
const DESC = "There are two ways to draw a circle in Python turtle: the built-in `circle()` method, or — as this exercise shows — approximating a circle with hundreds of tiny steps. Here is the step-by-step version and why it works."

const CODE = "import turtle as t\n\nfor i in range(0, 360):\n    t.fd(1)\n    t.rt(360/360)"
const BODY_HTML = "<p>This version builds a circle from 360 tiny forward steps of 1 pixel, turning 1 degree each time. A circle is really a polygon with very many, very short sides.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\nfor i in range(0, 360):\n    t.fd(1)\n    t.rt(360/360)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>for i in range(360)</code> repeats 360 times — one degree of the full turn.</li><li><code>t.fd(1)</code> takes a tiny 1-pixel step so the curve looks smooth.</li><li><code>t.rt(360/360)</code> turns 1 degree per step.</li><li>360 steps × 1 degree = one full 360° turn: a closed circle.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Break the circle into tiny edges.</strong> The loop draws 360 short segments. Each is only 1 pixel, so together they look like a smooth curve.</li><li><strong>Turn 1 degree at a time.</strong> <code>360/360</code> equals 1. After 360 steps the turtle has turned a full 360 degrees.</li><li><strong>Control the size.</strong> The radius comes from the step length: <code>t.fd(2)</code> makes a bigger circle than <code>t.fd(1)</code>.</li><li><strong>Why approximate?.</strong> On screen every curve is made of small segments; stepping and turning is exactly how turtle simulates a circle.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Too few iterations — you get an arc, not a full circle.</li><li>Steps too long (<code>t.fd(20)</code>) — the shape looks like a polygon.</li><li>Wrong turn angle — the total isn't 360°, so it may not close.</li><li>Putting only one of the two lines in the loop.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change <code>t.fd(1)</code> to <code>t.fd(2)</code> to grow the circle. Then change the loop to <code>range(180)</code> to draw only a half circle. For a quick circle you can also use <code>t.circle(100)</code>.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a circle in Python turtle?</h3>\n          <p>The simplest way is <code>turtle.circle(100)</code>. To draw one by stepping, loop 360 times doing <code>fd(1); rt(1)</code> so the tiny segments form a smooth circle.</p>\n          <h3>What does turtle.circle() do?</h3>\n          <p><code>circle(radius)</code> draws a full circle of the given radius, with the centre to the turtle's left. A second argument like <code>circle(100, 180)</code> draws only an arc.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a circle in Python turtle?","The simplest way is `turtle.circle(100)`. To draw one by stepping, loop 360 times doing `fd(1); rt(1)` so the tiny segments form a smooth circle."],["What does turtle.circle() do?","`circle(radius)` draws a full circle of the given radius, with the centre to the turtle's left. A second argument like `circle(100, 180)` draws only an arc."]]
const STEPS = [{"name":"Break the circle into tiny edges","text":"The loop draws 360 short segments. Each is only 1 pixel, so together they look like a smooth curve.","pos":1},{"name":"Turn 1 degree at a time","text":"`360/360` equals 1. After 360 steps the turtle has turned a full 360 degrees.","pos":2},{"name":"Control the size","text":"The radius comes from the step length: `t.fd(2)` makes a bigger circle than `t.fd(1)`.","pos":3},{"name":"Why approximate?","text":"On screen every curve is made of small segments; stepping and turning is exactly how turtle simulates a circle.","pos":4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-circle/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-22/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-circle/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">circle</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
