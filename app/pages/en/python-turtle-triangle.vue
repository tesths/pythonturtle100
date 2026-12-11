<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-triangle/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Triangle in Python Turtle"
const DESC = "Drawing an equilateral triangle in Python turtle is a one-line loop — but the turn angle trips people up. It is 120°, not the 60° interior angle you might expect. Here is why."

const CODE = "# Without a loop\nimport turtle as t\n\nt.fd(100)\nt.rt(120)\nt.fd(100)\nt.rt(120)\nt.fd(100)\nt.rt(120)\n\n# With a loop\n\nfor i in range(3):\n    t.fd(100)\n    t.rt(120)"
const BODY_HTML = "<p>An equilateral triangle has three equal sides. Turtle turns the exterior angle at each corner, which is 180 − 60 = 120 degrees — not the 60-degree interior angle.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code># Without a loop\nimport turtle as t\n\nt.fd(100)\nt.rt(120)\nt.fd(100)\nt.rt(120)\nt.fd(100)\nt.rt(120)\n\n# With a loop\n\nfor i in range(3):\n    t.fd(100)\n    t.rt(120)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>for i in range(3)</code> repeats once per side.</li><li><code>t.fd(100)</code> draws each side 100 pixels long.</li><li><code>t.rt(120)</code> turns the exterior angle (not the 60° interior angle).</li><li>Three 120° turns sum to 360°, closing the triangle.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Find the repeated step.</strong> Every side is drawn the same way: move forward, then turn. That step goes in a <code>for</code> loop.</li><li><strong>Loop three times.</strong> A triangle has 3 sides, so <code>range(3)</code> repeats the step three times.</li><li><strong>Turn the exterior angle.</strong> <code>t.rt(120)</code> is the exterior angle. Writing <code>t.rt(60)</code> turns too little and the triangle won't close.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Using 60° (the interior angle) instead of 120° (the turn angle).</li><li>Looping 2 or 4 times — wrong number of sides.</li><li>Unequal side lengths — it stops being equilateral.</li><li>Forgetting to indent both lines inside the loop.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Try drawing it without the loop by writing <code>t.fd(100); t.rt(120)</code> three times. Then change <code>t.rt(120)</code> to <code>t.lt(120)</code> and watch the triangle draw the other way.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a triangle in Python turtle?</h3>\n          <p>Use <code>for i in range(3): t.fd(100); t.rt(120)</code>. Three sides with a 120-degree exterior turn form an equilateral triangle.</p>\n          <h3>Why 120 degrees and not 60 for a triangle?</h3>\n          <p>The turtle turns the exterior angle at each corner. For an equilateral triangle the interior angle is 60, so the exterior turn is 180 − 60 = 120 degrees.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a triangle in Python turtle?","Use `for i in range(3): t.fd(100); t.rt(120)`. Three sides with a 120-degree exterior turn form an equilateral triangle."],["Why 120 degrees and not 60 for a triangle?","The turtle turns the exterior angle at each corner. For an equilateral triangle the interior angle is 60, so the exterior turn is 180 − 60 = 120 degrees."]]
const STEPS = [{"name":"Find the repeated step","text":"Every side is drawn the same way: move forward, then turn. That step goes in a `for` loop.","pos":1},{"name":"Loop three times","text":"A triangle has 3 sides, so `range(3)` repeats the step three times.","pos":2},{"name":"Turn the exterior angle","text":"`t.rt(120)` is the exterior angle. Writing `t.rt(60)` turns too little and the triangle won't close.","pos":3}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-triangle/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-4/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-triangle/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">triangle</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
