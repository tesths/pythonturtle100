<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-spiral-square/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Spiral Square in Python Turtle"
const DESC = "A spiral square is just a loop that grows the side length and turns 90° each step. Each side is a little longer than the last, so the square spirals outward."

const CODE = "import turtle as t\ns = 10\nfor i in range(0, 13):\n    t.fd(s)\n    t.rt(90)\n    s = s + 10"
const BODY_HTML = "<p>Each step draws a side and turns 90 degrees, but the side length grows by 10 every time, so instead of closing into a square the path spirals outward.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\ns = 10\nfor i in range(0, 13):\n    t.fd(s)\n    t.rt(90)\n    s = s + 10</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>s = 10</code> is the starting side length.</li><li><code>for i in range(0, 13)</code> draws 13 sides.</li><li><code>t.fd(s)</code> uses the current length; <code>t.rt(90)</code> turns a right angle.</li><li><code>s = s + 10</code> grows the side each step — that is what makes it spiral.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Start the spiral.</strong> The side starts at 10 pixels.</li><li><strong>Draw and turn.</strong> <code>t.fd(s)</code> then <code>t.rt(90)</code> each iteration.</li><li><strong>Grow each side.</strong> <code>s = s + 10</code> makes every side longer than the previous one, so the shape keeps expanding outward.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Forgetting <code>s = s + 10</code> — it draws a plain square that closes up.</li><li>Growing too fast — the spiral looks coarse.</li><li>Wrong turn angle — it stops being square-cornered.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change <code>s = s + 10</code> to <code>+ 5</code> for a tighter spiral or <code>+ 20</code> for a wider one, and adjust <code>range(0, 13)</code> for more or fewer turns.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a spiral square in Python turtle?</h3>\n          <p>Loop, drawing a side and turning 90 degrees, while increasing the side length each iteration: <code>s = 10; for i in range(13): t.fd(s); t.rt(90); s = s + 10</code>.</p>\n          <h3>What makes a square spiral instead of a square?</h3>\n          <p>The side length changes each loop. If every side were equal it would close into a square; growing it makes the path spiral outward.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a spiral square in Python turtle?","Loop, drawing a side and turning 90 degrees, while increasing the side length each iteration: `s = 10; for i in range(13): t.fd(s); t.rt(90); s = s + 10`."],["What makes a square spiral instead of a square?","The side length changes each loop. If every side were equal it would close into a square; growing it makes the path spiral outward."]]
const STEPS = [{"name":"Start the spiral","text":"The side starts at 10 pixels.","pos":1},{"name":"Draw and turn","text":"`t.fd(s)` then `t.rt(90)` each iteration.","pos":2},{"name":"Grow each side","text":"`s = s + 10` makes every side longer than the previous one, so the shape keeps expanding outward.","pos":3}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-spiral-square/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-68/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-spiral-square/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">spiral square</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
