<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-branch/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Branch (Leaf Sprig) in Python Turtle"
const DESC = "This six-branch sprig shows how a function plus a rotation loop can stamp one shape around a centre. Draw one branch, turn 60°, repeat six times."

const CODE = "import turtle as t\ndef zhi():\n    for i in range(0,2):\n        t.fd(30)\n        t.lt(30)\n        t.fd(10)\n        t.bk(10)\n        t.rt(60)\n        t.fd(10)\n        t.bk(10)\n        t.lt(30)\n    t.fd(30)\n    t.rt(30)\n    for i in range(0,2):\n        t.fd(10)\n        t.lt(60)\n        t.fd(10)\n        t.lt(120)\n    t.lt(30)\n    t.bk(90)\n    return\n\nt.lt(90)\nfor i in range(0,6):\n    zhi()\n    t.rt(60)"
const BODY_HTML = "<p>Each branch is a small forked shape drawn by the <code>zhi()</code> function. Calling it 6 times, turning 60 degrees between calls, spreads six branches evenly around the centre.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\ndef zhi():\n    for i in range(0,2):\n        t.fd(30)\n        t.lt(30)\n        t.fd(10)\n        t.bk(10)\n        t.rt(60)\n        t.fd(10)\n        t.bk(10)\n        t.lt(30)\n    t.fd(30)\n    t.rt(30)\n    for i in range(0,2):\n        t.fd(10)\n        t.lt(60)\n        t.fd(10)\n        t.lt(120)\n    t.lt(30)\n    t.bk(90)\n    return\n\nt.lt(90)\nfor i in range(0,6):\n    zhi()\n    t.rt(60)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>def zhi()</code> draws one complete branch.</li><li><code>for i in range(0, 2)</code> draws the two symmetric halves.</li><li><code>t.fd</code> / <code>t.bk</code> make the forking twigs.</li><li>The outer loop turns <code>t.rt(60)</code> to place 6 branches.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Draw one branch.</strong> <code>zhi()</code> draws a central stem with two forked twigs and returns to the start.</li><li><strong>Space them out.</strong> Turn <code>t.lt(90)</code> to start, then the loop calls <code>zhi()</code> 6 times turning <code>t.rt(60)</code> between each.</li><li><strong>Full sprig.</strong> Six branches at 60° intervals fill the circle evenly.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Wrong turn between branches (not 60°) — they bunch up or leave a gap.</li><li>The function not returning to the start — branches drift off-centre.</li><li>Mismatched fd/bk lengths — the twigs look uneven.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change <code>t.rt(60)</code> and <code>range(0, 6)</code> together to make more or fewer branches, e.g. 8 branches at 45°.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a branch or leaf sprig in Python turtle?</h3>\n          <p>Define a function that draws one forked branch, then call it several times turning between calls (e.g. six branches turning 60 degrees each) to spread them around a centre.</p>\n          <h3>Why use a function for repeated shapes?</h3>\n          <p>A function draws one unit once and reuses it, so placing many branches is just a short loop instead of duplicated code.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a branch or leaf sprig in Python turtle?","Define a function that draws one forked branch, then call it several times turning between calls (e.g. six branches turning 60 degrees each) to spread them around a centre."],["Why use a function for repeated shapes?","A function draws one unit once and reuses it, so placing many branches is just a short loop instead of duplicated code."]]
const STEPS = [{"name":"Draw one branch","text":"`zhi()` draws a central stem with two forked twigs and returns to the start.","pos":1},{"name":"Space them out","text":"Turn `t.lt(90)` to start, then the loop calls `zhi()` 6 times turning `t.rt(60)` between each.","pos":2},{"name":"Full sprig","text":"Six branches at 60° intervals fill the circle evenly.","pos":3}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-branch/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-79/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-branch/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">branch</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
