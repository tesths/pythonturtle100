<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-butterfly/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Butterfly in Python Turtle"
const DESC = "This butterfly is built from triangles: four growing triangles make each wing, plus a body and two antennae. A small triangle function does the heavy lifting."

const CODE = "import turtle as t\ndef sjx(d):\n    for i in range(0,3):\n        t.fd(d)\n        t.rt(120)\n\n# Left wing\nt.lt(30)\ns = 40\nfor i in range(0, 4):\n    sjx(s)\n    s = s + 10\n\n# Lower triangle\ns = 40\nt.rt(90)\nsjx(s)\n\n# Right wing\nt.rt(90)\ns = 40\nfor i in range(0, 4):\n    sjx(s)\n    s = s + 10\n\n# Two antennae\nt.rt(90)\nt.fd(60)\nt.lt(120)\nt.fd(10)\nt.pu()\nt.home()\nt.pd()\nt.lt(60)\nt.fd(60)\nt.rt(120)\nt.fd(10)"
const BODY_HTML = "<p>The butterfly uses a <code>sjx(d)</code> function that draws one triangle. A row of growing triangles forms each wing, then two antennae finish the drawing.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\ndef sjx(d):\n    for i in range(0,3):\n        t.fd(d)\n        t.rt(120)\n\n# Left wing\nt.lt(30)\ns = 40\nfor i in range(0, 4):\n    sjx(s)\n    s = s + 10\n\n# Lower triangle\ns = 40\nt.rt(90)\nsjx(s)\n\n# Right wing\nt.rt(90)\ns = 40\nfor i in range(0, 4):\n    sjx(s)\n    s = s + 10\n\n# Two antennae\nt.rt(90)\nt.fd(60)\nt.lt(120)\nt.fd(10)\nt.pu()\nt.home()\nt.pd()\nt.lt(60)\nt.fd(60)\nt.rt(120)\nt.fd(10)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>def sjx(d)</code> draws one equilateral triangle of side <code>d</code>.</li><li>A <code>for</code> loop draws four growing triangles per wing.</li><li><code>t.lt(30)</code> / <code>t.rt(90)</code> orient the wings around the body.</li><li>The antennae are two short lines drawn at the end.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Define the triangle.</strong> <code>sjx(d)</code> draws one triangle; the wings are made of these.</li><li><strong>Left wing.</strong> Turn <code>t.lt(30)</code> and draw 4 triangles whose size grows by 10 each time.</li><li><strong>Body and right wing.</strong> Turn to draw the lower triangle and mirror the wing on the right.</li><li><strong>Antennae.</strong> Two short <code>t.fd</code> lines with a turn make the antennae.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Wrong starting angle — the wings won't be symmetric.</li><li>Not growing the triangle size — the wings lose their fan shape.</li><li>Mismatched left/right blocks — the butterfly looks lopsided.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change the starting size <code>s = 40</code> or the growth to make the wings larger or smaller. See if you can add a symmetric pair of smaller triangles.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a butterfly in Python turtle?</h3>\n          <p>Make a triangle function, then draw a fan of growing triangles for each wing (mirroring the turns) and add a small body and two antennae.</p>\n          <h3>Can I draw complex pictures with turtle triangles?</h3>\n          <p>Yes — many pictures (butterflies, flowers, stars) are just small shapes like triangles repeated and rotated. A reusable function keeps it manageable.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a butterfly in Python turtle?","Make a triangle function, then draw a fan of growing triangles for each wing (mirroring the turns) and add a small body and two antennae."],["Can I draw complex pictures with turtle triangles?","Yes — many pictures (butterflies, flowers, stars) are just small shapes like triangles repeated and rotated. A reusable function keeps it manageable."]]
const STEPS = [{"name":"Define the triangle","text":"`sjx(d)` draws one triangle; the wings are made of these.","pos":1},{"name":"Left wing","text":"Turn `t.lt(30)` and draw 4 triangles whose size grows by 10 each time.","pos":2},{"name":"Body and right wing","text":"Turn to draw the lower triangle and mirror the wing on the right.","pos":3},{"name":"Antennae","text":"Two short `t.fd` lines with a turn make the antennae.","pos":4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-butterfly/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-92/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-butterfly/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">butterfly</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
