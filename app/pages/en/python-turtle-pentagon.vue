<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-pentagon/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Pentagon in Python Turtle"
const DESC = "A regular pentagon is five equal sides with a 72° turn each — that is 360° split into five. Here is the loop and how to adjust it for any regular polygon."

const CODE = "import turtle as t\n\nfor i in range(0, 5):\n    t.fd(100)\n    t.rt(360/5)"
const BODY_HTML = "<p>A regular pentagon has 5 equal sides. One full turn is 360°, so each corner turns 360/5 = 72 degrees.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\nfor i in range(0, 5):\n    t.fd(100)\n    t.rt(360/5)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>for i in range(0, 5)</code> repeats for the 5 sides.</li><li><code>t.fd(100)</code> draws each side 100 pixels long.</li><li><code>t.rt(360/5)</code> turns 72 degrees per corner.</li><li>For any regular polygon, the turn is <code>360 / sides</code>.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Confirm the side count.</strong> The shape is a pentagon, so loop <code>range(0, 5)</code>.</li><li><strong>Keep sides equal.</strong> <code>t.fd(100)</code> draws each side at 100 pixels so the pentagon stays regular.</li><li><strong>Compute the turn.</strong> 360° divided by 5 sides is 72°, so <code>t.rt(360/5)</code>.</li><li><strong>Loop instead of repeating.</strong> The loop collects the repeated move-and-turn step, so resizing is a one-number change.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Looping 4 or 6 times — you get a quadrilateral or hexagon.</li><li>Writing <code>5/360</code> instead of <code>360/5</code> — the turn is tiny and it won't close.</li><li>Forgetting to indent both lines inside the loop.</li><li>Mixing <code>t.rt()</code> and <code>t.lt()</code> — it still closes but draws the other way.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change <code>100</code> to <code>60</code> or <code>150</code> to resize. Then change the loop to <code>6</code> and the angle to <code>360/6</code> to draw a hexagon.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a pentagon in Python turtle?</h3>\n          <p>Use <code>for i in range(5): t.fd(100); t.rt(360/5)</code>. Five equal sides with a 72-degree turn make a regular pentagon.</p>\n          <h3>How can I draw any regular polygon?</h3>\n          <p>Loop once per side and turn <code>360 / number_of_sides</code> degrees after each: e.g. <code>t.rt(360/n)</code> for an n-sided polygon.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a pentagon in Python turtle?","Use `for i in range(5): t.fd(100); t.rt(360/5)`. Five equal sides with a 72-degree turn make a regular pentagon."],["How can I draw any regular polygon?","Loop once per side and turn `360 / number_of_sides` degrees after each: e.g. `t.rt(360/n)` for an n-sided polygon."]]
const STEPS = [{"name":"Confirm the side count","text":"The shape is a pentagon, so loop `range(0, 5)`.","pos":1},{"name":"Keep sides equal","text":"`t.fd(100)` draws each side at 100 pixels so the pentagon stays regular.","pos":2},{"name":"Compute the turn","text":"360° divided by 5 sides is 72°, so `t.rt(360/5)`.","pos":3},{"name":"Loop instead of repeating","text":"The loop collects the repeated move-and-turn step, so resizing is a one-number change.","pos":4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-pentagon/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-20/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-pentagon/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">pentagon</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
