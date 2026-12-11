<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-fan/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Fan in Python Turtle"
const DESC = "This fan is nine thin triangles radiating from a point. Draw one triangle, turn a small angle, repeat — the tiny turn spreads the triangles into a fan."

const CODE = "import turtle as t\ndef sanjiao():\n    for i in range(0,3):\n        t.fd(100)\n        t.lt(120)\n    return\n\nt.lt(20)\nfor i in range(0,9):\n    sanjiao()\n    t.lt(10)"
const BODY_HTML = "<p>A triangle function <code>sanjiao()</code> draws one blade. A loop calls it nine times, turning just 10 degrees between blades, so they overlap into a fan.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\ndef sanjiao():\n    for i in range(0,3):\n        t.fd(100)\n        t.lt(120)\n    return\n\nt.lt(20)\nfor i in range(0,9):\n    sanjiao()\n    t.lt(10)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>def sanjiao()</code> draws one thin triangle blade.</li><li><code>t.lt(20)</code> gives the fan its initial tilt.</li><li><code>for i in range(0, 9)</code> draws nine blades.</li><li><code>t.lt(10)</code> between blades spreads them into a fan.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Define the blade.</strong> <code>sanjiao()</code> draws one triangle.</li><li><strong>Tilt and loop.</strong> <code>t.lt(20)</code> tilts the start, then the loop draws 9 blades turning <code>t.lt(10)</code> between each.</li><li><strong>Fan out.</strong> The small 10-degree turns overlap the blades into a fan shape.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>A large turn between blades — they spread too far and stop overlapping.</li><li>Wrong blade count — the fan looks sparse or overcrowded.</li><li>Missing the initial <code>t.lt(20)</code> — the fan tilts the wrong way.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change the turn <code>t.lt(10)</code> and count <code>range(0, 9)</code> to make a denser or wider fan. Try <code>t.lt(5)</code> with more blades.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a fan in Python turtle?</h3>\n          <p>Draw one triangle in a function, then call it in a loop turning a small angle (like 10 degrees) between calls so the blades overlap into a fan.</p>\n          <h3>What controls how spread out the fan is?</h3>\n          <p>The turn angle between blades. A small angle keeps the blades close and overlapping; a larger angle spreads them apart.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a fan in Python turtle?","Draw one triangle in a function, then call it in a loop turning a small angle (like 10 degrees) between calls so the blades overlap into a fan."],["What controls how spread out the fan is?","The turn angle between blades. A small angle keeps the blades close and overlapping; a larger angle spreads them apart."]]
const STEPS = [{"name":"Define the blade","text":"`sanjiao()` draws one triangle.","pos":1},{"name":"Tilt and loop","text":"`t.lt(20)` tilts the start, then the loop draws 9 blades turning `t.lt(10)` between each.","pos":2},{"name":"Fan out","text":"The small 10-degree turns overlap the blades into a fan shape.","pos":3}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-fan/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-81/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-fan/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">fan</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
