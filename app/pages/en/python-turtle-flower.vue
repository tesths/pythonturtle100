<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-flower/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Flower (Plum Blossom) in Python Turtle"
const DESC = "This flower is made of overlapping half-circle petals arranged in a ring. A single reusable function draws each petal arc and steps around the centre — change one number to change the number of petals."

const CODE = "import turtle as t\ndef meihua(n, d):\n    for i in range(0, n):\n        t.circle(-d, 180)\n        t.lt(180-360/n)\n    return\nt.lt(90)\nmeihua(3, 40)\n# meihua(4, 40)\n# meihua(5, 40)"
const BODY_HTML = "<p>Each petal is a half-circle arc. Drawing several of them, turning a bit between each, arranges the petals into a flower. The <code>meihua(n, d)</code> function takes the petal count <code>n</code> and radius <code>d</code>.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\ndef meihua(n, d):\n    for i in range(0, n):\n        t.circle(-d, 180)\n        t.lt(180-360/n)\n    return\nt.lt(90)\nmeihua(3, 40)\n# meihua(4, 40)\n# meihua(5, 40)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>def meihua(n, d)</code> draws a flower of <code>n</code> petals of radius <code>d</code>.</li><li><code>t.circle(-d, 180)</code> draws one half-circle petal.</li><li><code>t.lt(180-360/n)</code> turns between petals to spread them evenly.</li><li><code>meihua(3, 40)</code> draws 3 petals; change <code>n</code> for more.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Draw one petal.</strong> <code>t.circle(-d, 180)</code> draws a half circle — one petal.</li><li><strong>Turn between petals.</strong> <code>t.lt(180 - 360/n)</code> rotates so the next petal sits next to the previous one.</li><li><strong>Choose the petal count.</strong> <code>meihua(3, 40)</code> makes a 3-petal flower; <code>meihua(4, 40)</code> or <code>meihua(5, 40)</code> makes more petals.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Wrong turn between petals — petals overlap or leave gaps.</li><li>Using a positive radius instead of negative — the arcs curve the wrong way.</li><li>Too few petals to look like a flower.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Uncomment <code>meihua(4, 40)</code> or <code>meihua(5, 40)</code> to draw flowers with more petals. Change the radius <code>40</code> to make the petals bigger.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a flower in Python turtle?</h3>\n          <p>Draw several half-circle petals in a ring: define <code>meihua(n, d)</code> that draws <code>n</code> arcs with <code>t.circle(-d, 180)</code>, turning <code>180 - 360/n</code> between petals, then call it.</p>\n          <h3>How do I change how many petals the flower has?</h3>\n          <p>Change the first argument <code>n</code> in <code>meihua(n, d)</code>. <code>meihua(3, 40)</code> gives 3 petals, <code>meihua(5, 40)</code> gives 5.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a flower in Python turtle?","Draw several half-circle petals in a ring: define `meihua(n, d)` that draws `n` arcs with `t.circle(-d, 180)`, turning `180 - 360/n` between petals, then call it."],["How do I change how many petals the flower has?","Change the first argument `n` in `meihua(n, d)`. `meihua(3, 40)` gives 3 petals, `meihua(5, 40)` gives 5."]]
const STEPS = [{"name":"Draw one petal","text":"`t.circle(-d, 180)` draws a half circle — one petal.","pos":1},{"name":"Turn between petals","text":"`t.lt(180 - 360/n)` rotates so the next petal sits next to the previous one.","pos":2},{"name":"Choose the petal count","text":"`meihua(3, 40)` makes a 3-petal flower; `meihua(4, 40)` or `meihua(5, 40)` makes more petals.","pos":3}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-flower/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-93/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-flower/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">flower</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
