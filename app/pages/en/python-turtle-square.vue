<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-square/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Square in Python Turtle"
const DESC = "A square is the perfect first Python turtle program: four equal sides and four right angles. Here is the shortest correct code, a loop version, and why 90 degrees is the angle you need."

const CODE = "# Without a loop\nimport turtle as t\n\nt.fd(100)\nt.rt(90)\nt.fd(100)\nt.rt(90)\nt.fd(100)\nt.rt(90)\nt.fd(100)\nt.rt(90)\n\n# With a loop\n\nfor i in range(4):\n    t.fd(100)\n    t.rt(90)"
const BODY_HTML = "<p>A square has 4 equal sides and every corner is a right angle, so after drawing each side the turtle turns 90 degrees. The whole shape is just one action repeated four times.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code># Without a loop\nimport turtle as t\n\nt.fd(100)\nt.rt(90)\nt.fd(100)\nt.rt(90)\nt.fd(100)\nt.rt(90)\nt.fd(100)\nt.rt(90)\n\n# With a loop\n\nfor i in range(4):\n    t.fd(100)\n    t.rt(90)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>for i in range(4)</code> repeats the drawing step 4 times — one per side.</li><li><code>t.fd(100)</code> draws a side 100 pixels long.</li><li><code>t.rt(90)</code> turns a right angle before the next side.</li><li>Turning 90° each time adds up to 360°, so the turtle returns to where it started.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Repeat four sides.</strong> A square needs four sides, so the loop runs 4 times.</li><li><strong>Keep sides equal.</strong> <code>t.fd(100)</code> makes every side the same length — change the number to resize the square.</li><li><strong>Turn a right angle.</strong> <code>t.rt(90)</code> turns 90° after each side, which is exactly the square's corner angle.</li><li><strong>The shape closes.</strong> After the 4th turn the turtle faces the original direction again, so the square closes cleanly.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Turning 45° or 180° instead of 90° — the square won't close.</li><li>Using <code>range(3)</code> or <code>range(5)</code> — wrong number of sides.</li><li>Not indenting both lines inside the loop — only one of them repeats.</li><li>Different side lengths — that draws a rectangle, not a square.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change <code>100</code> to <code>60</code> or <code>150</code> to resize the square. Then try <code>t.lt(90)</code> instead of <code>t.rt(90)</code> — the square draws the other way around but is still a square.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a square in Python turtle?</h3>\n          <p>Use <code>for i in range(4): t.fd(100); t.rt(90)</code>. Four equal sides with a 90-degree turn between them make a closed square.</p>\n          <h3>Why 90 degrees for a square?</h3>\n          <p>A square has four right angles. Since the turtle turns the exterior angle at each corner, 90 degrees per side adds to 360 degrees and returns it to the start.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a square in Python turtle?","Use `for i in range(4): t.fd(100); t.rt(90)`. Four equal sides with a 90-degree turn between them make a closed square."],["Why 90 degrees for a square?","A square has four right angles. Since the turtle turns the exterior angle at each corner, 90 degrees per side adds to 360 degrees and returns it to the start."]]
const STEPS = [{"name":"Repeat four sides","text":"A square needs four sides, so the loop runs 4 times.","pos":1},{"name":"Keep sides equal","text":"`t.fd(100)` makes every side the same length — change the number to resize the square.","pos":2},{"name":"Turn a right angle","text":"`t.rt(90)` turns 90° after each side, which is exactly the square's corner angle.","pos":3},{"name":"The shape closes","text":"After the 4th turn the turtle faces the original direction again, so the square closes cleanly.","pos":4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-square/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-3/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-square/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">square</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
