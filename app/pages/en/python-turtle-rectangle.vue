<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-rectangle/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Rectangle in Python Turtle"
const DESC = "A rectangle is like a square but with two different side lengths. Draw a long side, a short side, and repeat twice — with a 90° turn after every side."

const CODE = "# Without a loop\nimport turtle as t\n\nt.fd(100)\nt.rt(90)\nt.fd(60)\nt.rt(90)\nt.fd(100)\nt.rt(90)\nt.fd(60)\nt.rt(90)\n\n# With a loop\n\nfor i in range(2):\n    t.fd(100)\n    t.rt(90)\n    t.fd(60)\n    t.rt(90)"
const BODY_HTML = "<p>A rectangle has two long sides and two short sides (here 100 and 60), with a right angle at every corner. One long+short pair, repeated twice, makes the whole shape.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code># Without a loop\nimport turtle as t\n\nt.fd(100)\nt.rt(90)\nt.fd(60)\nt.rt(90)\nt.fd(100)\nt.rt(90)\nt.fd(60)\nt.rt(90)\n\n# With a loop\n\nfor i in range(2):\n    t.fd(100)\n    t.rt(90)\n    t.fd(60)\n    t.rt(90)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>t.fd(100)</code> draws a long side; <code>t.fd(60)</code> draws a short side.</li><li><code>t.rt(90)</code> turns a right angle after every side.</li><li><code>for i in range(2)</code> repeats the long+short pair twice.</li><li>Four 90° turns complete the full 360° loop.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Tell long from short.</strong> The top edge is 100, the side edge is 60 — unlike a square, the sides differ.</li><li><strong>Turn after every side.</strong> <code>t.rt(90)</code> at each corner because every corner is a right angle.</li><li><strong>One pair = two sides.</strong> One loop iteration draws a long side then a short side. A rectangle has two such pairs, so loop twice.</li><li><strong>Keep turns consistent.</strong> Always turning right keeps the rectangle square to itself.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Looping 4 times — each iteration already draws two sides, so 4 would double-draw.</li><li>Swapping 100 and 60 — the rectangle stands tall instead of wide.</li><li>Missing the second <code>t.rt(90)</code> — the next loop starts at the wrong heading.</li><li>Using 100 for every side — that is a square, not a rectangle.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Make the long side <code>150</code> and the short side <code>80</code> to see the size and proportions change. Then try <code>t.lt(90)</code> to draw it on the other side.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a rectangle in Python turtle?</h3>\n          <p>Use a loop of 2, drawing a long side, a 90-degree turn, a short side and another 90-degree turn: <code>for i in range(2): t.fd(100); t.rt(90); t.fd(60); t.rt(90)</code>.</p>\n          <h3>How is a rectangle different from a square in turtle code?</h3>\n          <p>A square uses one side length and loops 4 times; a rectangle uses two different side lengths and loops twice, with a 90-degree turn after each side.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a rectangle in Python turtle?","Use a loop of 2, drawing a long side, a 90-degree turn, a short side and another 90-degree turn: `for i in range(2): t.fd(100); t.rt(90); t.fd(60); t.rt(90)`."],["How is a rectangle different from a square in turtle code?","A square uses one side length and loops 4 times; a rectangle uses two different side lengths and loops twice, with a 90-degree turn after each side."]]
const STEPS = [{"name":"Tell long from short","text":"The top edge is 100, the side edge is 60 — unlike a square, the sides differ.","pos":1},{"name":"Turn after every side","text":"`t.rt(90)` at each corner because every corner is a right angle.","pos":2},{"name":"One pair = two sides","text":"One loop iteration draws a long side then a short side. A rectangle has two such pairs, so loop twice.","pos":3},{"name":"Keep turns consistent","text":"Always turning right keeps the rectangle square to itself.","pos":4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-rectangle/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-9/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-rectangle/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">rectangle</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
