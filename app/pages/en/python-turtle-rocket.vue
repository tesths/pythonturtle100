<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-rocket/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Rocket in Python Turtle"
const DESC = "A rocket is several simple shapes joined together: a base, two parallelogram fins, and a pointed body. You build it block by block, keeping track of which way the turtle faces after each part."

const CODE = "import turtle as t\n# Base and bottom line\nt.fd(30)\nt.rt(90)\nt.fd(10)\nt.rt(90)\nt.fd(30)\nt.rt(90)\nt.fd(10)\nt.rt(90)\nt.bk(10)\nt.fd(50)\n\n# Right parallelogram (right fin)\nt.rt(45)\nt.fd(30)\nt.lt(135)\nt.fd(30)\nt.lt(45)\nt.fd(30)\nt.lt(135)\nt.fd(30)\n\n# Turn and draw the rocket body\nt.lt(180)\nt.fd(100)\nt.lt(30)\nt.fd(50)\nt.lt(120)\nt.fd(50)\nt.lt(30)\nt.fd(100)\n\n# Left parallelogram (left fin)\nt.rt(45)\nt.fd(30)\nt.rt(135)\nt.fd(30)\nt.rt(45)\nt.fd(30)\nt.rt(135)\nt.fd(30)"
const BODY_HTML = "<p>The rocket is drawn in four blocks — base and bottom line, right fin, body with a pointed tip, then left fin — each using straight moves and fixed-angle turns.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n# Base and bottom line\nt.fd(30)\nt.rt(90)\nt.fd(10)\nt.rt(90)\nt.fd(30)\nt.rt(90)\nt.fd(10)\nt.rt(90)\nt.bk(10)\nt.fd(50)\n\n# Right parallelogram (right fin)\nt.rt(45)\nt.fd(30)\nt.lt(135)\nt.fd(30)\nt.lt(45)\nt.fd(30)\nt.lt(135)\nt.fd(30)\n\n# Turn and draw the rocket body\nt.lt(180)\nt.fd(100)\nt.lt(30)\nt.fd(50)\nt.lt(120)\nt.fd(50)\nt.lt(30)\nt.fd(100)\n\n# Left parallelogram (left fin)\nt.rt(45)\nt.fd(30)\nt.rt(135)\nt.fd(30)\nt.rt(45)\nt.fd(30)\nt.rt(135)\nt.fd(30)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>t.fd</code> / <code>t.bk</code> move forward and backward to draw straight segments.</li><li><code>t.rt</code> / <code>t.lt</code> turn fixed angles to change direction between blocks.</li><li><code>t.rt(45)</code> and <code>t.lt(135)</code> form the parallelogram fins.</li><li><code>t.lt(30)</code> / <code>t.lt(120)</code> sketch the pointed rocket body.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Base.</strong> The opening <code>t.fd(30)</code> / <code>t.rt(90)</code> / <code>t.fd(10)</code> turns draw the small rectangular base.</li><li><strong>Right fin.</strong> <code>t.rt(45)</code>, <code>t.fd(30)</code>, <code>t.lt(135)</code> draw the right parallelogram.</li><li><strong>Body.</strong> <code>t.lt(180)</code>, <code>t.fd(100)</code>, <code>t.lt(30)</code>, <code>t.fd(50)</code> outline the pointed body.</li><li><strong>Left fin.</strong> The final <code>t.rt(45)</code> block mirrors the right fin.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Losing track of the turtle's heading between blocks — everything after that is off.</li><li>Mixing up 45° and 135° in the fins — they stop being parallelograms.</li><li>Skipping the <code>t.lt(180)</code> before the body — the body points the wrong way.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Try making the fins bigger (change <code>fd(30)</code> to <code>fd(40)</code>) or the body longer (the <code>fd(100)</code> lines). Watch how each block still fits together.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a rocket in Python turtle?</h3>\n          <p>Build it in blocks: a rectangular base, two parallelogram fins made with 45/135-degree turns, and a pointed body made with 30/120-degree turns.</p>\n          <h3>Why does drawing shapes like a rocket need fixed angles?</h3>\n          <p>Each part is a polygon with known angles, so you turn fixed amounts to keep the turtle aligned and the blocks fitting together.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a rocket in Python turtle?","Build it in blocks: a rectangular base, two parallelogram fins made with 45/135-degree turns, and a pointed body made with 30/120-degree turns."],["Why does drawing shapes like a rocket need fixed angles?","Each part is a polygon with known angles, so you turn fixed amounts to keep the turtle aligned and the blocks fitting together."]]
const STEPS = [{"name":"Base","text":"The opening `t.fd(30)` / `t.rt(90)` / `t.fd(10)` turns draw the small rectangular base.","pos":1},{"name":"Right fin","text":"`t.rt(45)`, `t.fd(30)`, `t.lt(135)` draw the right parallelogram.","pos":2},{"name":"Body","text":"`t.lt(180)`, `t.fd(100)`, `t.lt(30)`, `t.fd(50)` outline the pointed body.","pos":3},{"name":"Left fin","text":"The final `t.rt(45)` block mirrors the right fin.","pos":4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-rocket/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-80/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-rocket/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">rocket</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
