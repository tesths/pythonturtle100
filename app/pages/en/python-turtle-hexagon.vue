<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-hexagon/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Hexagon in Python Turtle"
const DESC = "A regular hexagon is six equal sides with a 60° turn after each. The formula `360 / sides` gives the angle for any regular polygon — here it is 360/6 = 60°."

const CODE = "import turtle as t\n\nfor i in range(0, 6):\n    t.fd(80)\n    t.rt(360/6)"
const BODY_HTML = "<p>A regular hexagon has 6 equal sides and a 60-degree exterior turn between them. That is just 360 divided by 6.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\nfor i in range(0, 6):\n    t.fd(80)\n    t.rt(360/6)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>for i in range(0, 6)</code> repeats for the 6 sides.</li><li><code>t.fd(80)</code> draws each side 80 pixels long.</li><li><code>t.rt(360/6)</code> turns 60 degrees — the exterior angle for 6 sides.</li><li><code>360 / n</code> gives the correct turn for any regular n-gon.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Set the side count.</strong> A hexagon has 6 sides, so loop <code>range(0, 6)</code>.</li><li><strong>Equal sides.</strong> <code>t.fd(80)</code> keeps all six sides the same length.</li><li><strong>Turn 60 degrees.</strong> One full turn is 360°, split into 6 turns, so each is 60°. Writing <code>360/6</code> shows the relation to the side count.</li><li><strong>Compare with the pentagon.</strong> The pentagon turns <code>360/5</code>; the hexagon turns <code>360/6</code>. Only the number changes.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Changing the loop count but not the turn angle — it won't close.</li><li>Writing <code>60/360</code> — the turn is far too small and it draws almost a straight line.</li><li>Putting <code>t.fd(80)</code> outside the loop — only one side is drawn.</li><li>Inconsistent indentation inside the loop.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change <code>80</code> to <code>50</code> or <code>120</code> to resize. Then change <code>6</code> to <code>8</code> and the angle to <code>360/8</code> to draw a regular octagon.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a hexagon in Python turtle?</h3>\n          <p>Use <code>for i in range(6): t.fd(80); t.rt(360/6)</code>. Six equal sides with a 60-degree turn each make a regular hexagon.</p>\n          <h3>What is the turtle turn angle for any regular polygon?</h3>\n          <p>It is <code>360 / number_of_sides</code>. Use <code>360/5</code> for a pentagon, <code>360/6</code> for a hexagon, <code>360/8</code> for an octagon, and so on.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a hexagon in Python turtle?","Use `for i in range(6): t.fd(80); t.rt(360/6)`. Six equal sides with a 60-degree turn each make a regular hexagon."],["What is the turtle turn angle for any regular polygon?","It is `360 / number_of_sides`. Use `360/5` for a pentagon, `360/6` for a hexagon, `360/8` for an octagon, and so on."]]
const STEPS = [{"name":"Set the side count","text":"A hexagon has 6 sides, so loop `range(0, 6)`.","pos":1},{"name":"Equal sides","text":"`t.fd(80)` keeps all six sides the same length.","pos":2},{"name":"Turn 60 degrees","text":"One full turn is 360°, split into 6 turns, so each is 60°. Writing `360/6` shows the relation to the side count.","pos":3},{"name":"Compare with the pentagon","text":"The pentagon turns `360/5`; the hexagon turns `360/6`. Only the number changes.","pos":4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-hexagon/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-21/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-hexagon/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">hexagon</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
