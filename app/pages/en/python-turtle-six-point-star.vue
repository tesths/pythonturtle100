<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-six-point-star/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Six-Pointed Star (Hexagram) in Python Turtle"
const DESC = "A six-pointed star (hexagram) is built from a reusable \"spike\" function repeated six times, half of them flipped. Defining a function keeps the code clean."

const CODE = "import turtle as t\ndef sanjiao():\n    for i in range(0,4):\n        t.fd(50)\n        t.rt(120)\n    return\n\nfor i in range(0,6):\n    sanjiao()\n    t.lt(180)"
const BODY_HTML = "<p>Each spike is a small shape of four edges turning 120 degrees. Drawing six spikes, flipping direction by 180 degrees each time, produces a regular six-pointed star.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\ndef sanjiao():\n    for i in range(0,4):\n        t.fd(50)\n        t.rt(120)\n    return\n\nfor i in range(0,6):\n    sanjiao()\n    t.lt(180)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>def sanjiao()</code> defines one spike (4 edges, 120° turns).</li><li><code>for i in range(0, 4)</code> draws the 4 edges of a spike.</li><li><code>for i in range(0, 6)</code> draws the six spikes.</li><li><code>t.lt(180)</code> alternates each spike so they interleave into a hexagram.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Define the spike.</strong> <code>sanjiao()</code> draws one pointed unit using four edges and 120-degree turns.</li><li><strong>Place the spikes.</strong> The outer loop calls the spike 6 times.</li><li><strong>Flip each one.</strong> <code>t.lt(180)</code> after each spike alternates their direction so they interlock.</li><li><strong>Result.</strong> Six interleaved spikes form a regular six-pointed star.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Wrong turn angle inside the spike — the points won't be sharp.</li><li>Missing the <code>t.lt(180)</code> — the spikes stack instead of interleaving.</li><li>Looping the outer loop a number other than 6.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Try <code>t.lt(120)</code> at the end of the outer loop, or change the 4-edge spike into a triangle, to explore different star variants.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a six-pointed star in Python turtle?</h3>\n          <p>Define a function that draws one spike, then call it 6 times, turning 180 degrees after each so the spikes alternate and interlock into a hexagram.</p>\n          <h3>Why define a function for a star?</h3>\n          <p>A six-pointed star repeats the same spike six times. A function lets you draw it once and reuse it, keeping the code short and readable.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a six-pointed star in Python turtle?","Define a function that draws one spike, then call it 6 times, turning 180 degrees after each so the spikes alternate and interlock into a hexagram."],["Why define a function for a star?","A six-pointed star repeats the same spike six times. A function lets you draw it once and reuse it, keeping the code short and readable."]]
const STEPS = [{"name":"Define the spike","text":"`sanjiao()` draws one pointed unit using four edges and 120-degree turns.","pos":1},{"name":"Place the spikes","text":"The outer loop calls the spike 6 times.","pos":2},{"name":"Flip each one","text":"`t.lt(180)` after each spike alternates their direction so they interlock.","pos":3},{"name":"Result","text":"Six interleaved spikes form a regular six-pointed star.","pos":4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-six-point-star/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-77/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-six-point-star/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">six point star</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
