<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-dotted-line/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Dotted Line in Python Turtle"
const DESC = "A dashed line is easy once you know pen up and pen down. Draw a short dash, lift the pen, skip forward, drop the pen, repeat — that is the whole idea."

const CODE = "import turtle as t\n\nfor i in range(0, 10):\n    t.pd()\n    t.fd(5)\n    t.pu()\n    t.fd(5)"
const BODY_HTML = "<p>A dashed line is made of small units: draw a 5-pixel dash with the pen down, then lift the pen and move 5 pixels to leave a gap. Repeat 10 times.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\nfor i in range(0, 10):\n    t.pd()\n    t.fd(5)\n    t.pu()\n    t.fd(5)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>t.pd()</code> puts the pen down so movement draws.</li><li><code>t.pu()</code> lifts the pen so movement leaves no line.</li><li><code>t.fd(5)</code> is used both for the dash and the gap.</li><li>The loop repeats draw-then-skip 10 times.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Pen down, draw a dash.</strong> <code>t.pd()</code> then <code>t.fd(5)</code> draws a 5-pixel dash.</li><li><strong>Pen up, leave a gap.</strong> <code>t.pu()</code> then <code>t.fd(5)</code> moves 5 pixels without drawing.</li><li><strong>Repeat.</strong> The loop runs 10 times, producing a regular dashed line.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Forgetting to lift the pen — the line becomes solid.</li><li>Forgetting to put the pen back down — nothing after the first dash is drawn.</li><li>Unequal dash and gap lengths — the dashed look gets irregular.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change the dash/gap length (both <code>t.fd(5)</code> lines) to make dashes longer or shorter. Try <code>range(20)</code> for a longer dashed line.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a dotted line in Python turtle?</h3>\n          <p>Alternate pen down and pen up: <code>for i in range(10): t.pd(); t.fd(5); t.pu(); t.fd(5)</code>. The pen-down steps draw dashes; pen-up steps leave gaps.</p>\n          <h3>What do penup() and pendown() do?</h3>\n          <p><code>pendown()</code> (or <code>pd()</code>) lets movement draw a line; <code>penup()</code> (or <code>pu()</code>) lifts the pen so movement leaves no line — handy for gaps and jumps.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a dotted line in Python turtle?","Alternate pen down and pen up: `for i in range(10): t.pd(); t.fd(5); t.pu(); t.fd(5)`. The pen-down steps draw dashes; pen-up steps leave gaps."],["What do penup() and pendown() do?","`pendown()` (or `pd()`) lets movement draw a line; `penup()` (or `pu()`) lifts the pen so movement leaves no line — handy for gaps and jumps."]]
const STEPS = [{"name":"Pen down, draw a dash","text":"`t.pd()` then `t.fd(5)` draws a 5-pixel dash.","pos":1},{"name":"Pen up, leave a gap","text":"`t.pu()` then `t.fd(5)` moves 5 pixels without drawing.","pos":2},{"name":"Repeat","text":"The loop runs 10 times, producing a regular dashed line.","pos":3}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-dotted-line/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-24/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-dotted-line/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">dotted line</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
