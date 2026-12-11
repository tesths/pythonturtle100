<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-staircase/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Staircase in Python Turtle"
const DESC = "A staircase is one tiny unit repeated: up, over, done — five times. The turtle must return to \"up\" before each step, which is what the alternating right and left turns do."

const CODE = "import turtle as t\nt.lt(90)\nfor i in range(0, 5):\n    t.fd(50)\n    t.rt(90)\n    t.fd(50)\n    t.lt(90)"
const BODY_HTML = "<p>Each step is a vertical edge and a horizontal edge of 50 pixels with 90-degree corners. After every step the turtle turns back to \"up\" so the next step starts cleanly.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\nt.lt(90)\nfor i in range(0, 5):\n    t.fd(50)\n    t.rt(90)\n    t.fd(50)\n    t.lt(90)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>t.lt(90)</code> points the turtle up at the start.</li><li><code>t.fd(50)</code> draws each step edge.</li><li><code>t.rt(90)</code> then <code>t.lt(90)</code> go out and back to \"up\".</li><li><code>for i in range(0, 5)</code> repeats for 5 steps.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Face up.</strong> <code>t.lt(90)</code> turns the turtle to face up.</li><li><strong>One step.</strong> <code>t.fd(50)</code> up, <code>t.rt(90)</code> to the right, <code>t.fd(50)</code> across, <code>t.lt(90)</code> back to up.</li><li><strong>Repeat.</strong> The loop repeats this unit 5 times to climb the staircase.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Skipping the initial <code>t.lt(90)</code> — the staircase goes sideways.</li><li>Only one turn per step — the turtle's heading drifts and steps don't line up.</li><li>Unequal vertical/horizontal edges — the stairs look uneven.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change the step count <code>range(0, 5)</code> or the step size <code>50</code> to build a taller or smaller staircase.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a staircase in Python turtle?</h3>\n          <p>Repeat a step made of two 50-pixel edges with 90-degree turns, ending back facing up: <code>for i in range(5): t.fd(50); t.rt(90); t.fd(50); t.lt(90)</code>.</p>\n          <h3>Why the left turn after the right turn?</h3>\n          <p>The right turn goes from the vertical edge to the horizontal edge; the left turn brings the turtle back to facing up so each step starts aligned.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a staircase in Python turtle?","Repeat a step made of two 50-pixel edges with 90-degree turns, ending back facing up: `for i in range(5): t.fd(50); t.rt(90); t.fd(50); t.lt(90)`."],["Why the left turn after the right turn?","The right turn goes from the vertical edge to the horizontal edge; the left turn brings the turtle back to facing up so each step starts aligned."]]
const STEPS = [{"name":"Face up","text":"`t.lt(90)` turns the turtle to face up.","pos":1},{"name":"One step","text":"`t.fd(50)` up, `t.rt(90)` to the right, `t.fd(50)` across, `t.lt(90)` back to up.","pos":2},{"name":"Repeat","text":"The loop repeats this unit 5 times to climb the staircase.","pos":3}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-staircase/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-34/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-staircase/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">staircase</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
