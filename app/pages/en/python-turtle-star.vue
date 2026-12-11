<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-star/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Star in Python Turtle"
const DESC = "A five-pointed star looks tricky but is only five lines — the trick is turning 144° instead of the pentagon's 72°. Here is the exact code and the reason behind that number."

const CODE = "import turtle as t\n\nfor i in range(0, 5):\n    t.fd(100)\n    t.rt(144)"
const BODY_HTML = "<p>A five-pointed star is five equal lines, but the turtle turns 144 degrees after each line so it skips over the neighbouring point and crosses to the next one.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\nfor i in range(0, 5):\n    t.fd(100)\n    t.rt(144)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>for i in range(5)</code> draws the five star lines.</li><li><code>t.fd(100)</code> sets each line to 100 pixels.</li><li><code>t.rt(144)</code> jumps to the next (non-adjacent) point — that is what makes it a star, not a pentagon.</li><li>Five 144° turns add to 720°, tracing the star twice before it closes.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Loop five times.</strong> The star outline is five lines, so the loop runs 5 times.</li><li><strong>Keep lines equal.</strong> <code>t.fd(100)</code> makes each line the same length; change it to resize the whole star.</li><li><strong>Turn 144 degrees.</strong> <code>t.rt(144)</code> is larger than the pentagon's 72° because each line crosses to a non-adjacent point.</li><li><strong>The star closes.</strong> After the 5th line the turtle is back near the start, so the star closes.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Using 72° — that draws a pentagon shape, not a star.</li><li>Looping only 4 times — one line short, the star won't close.</li><li>Putting <code>t.rt(144)</code> outside the loop — the turtle just walks straight.</li><li>Bad indentation inside the loop.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change <code>100</code> to <code>60</code> or <code>140</code> to resize. Then try <code>t.lt(144)</code> instead of <code>t.rt(144)</code> to draw the star in the other direction.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a star in Python turtle?</h3>\n          <p>Use <code>for i in range(5): t.fd(100); t.rt(144)</code>. Five equal lines with a 144-degree turn make a five-pointed star.</p>\n          <h3>Why 144 degrees for a star?</h3>\n          <p>Each line of a five-pointed star connects to a non-adjacent point. The turn between such points is 144 degrees, which is why it looks like a star and not a pentagon.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a star in Python turtle?","Use `for i in range(5): t.fd(100); t.rt(144)`. Five equal lines with a 144-degree turn make a five-pointed star."],["Why 144 degrees for a star?","Each line of a five-pointed star connects to a non-adjacent point. The turn between such points is 144 degrees, which is why it looks like a star and not a pentagon."]]
const STEPS = [{"name":"Loop five times","text":"The star outline is five lines, so the loop runs 5 times.","pos":1},{"name":"Keep lines equal","text":"`t.fd(100)` makes each line the same length; change it to resize the whole star.","pos":2},{"name":"Turn 144 degrees","text":"`t.rt(144)` is larger than the pentagon's 72° because each line crosses to a non-adjacent point.","pos":3},{"name":"The star closes","text":"After the 5th line the turtle is back near the start, so the star closes.","pos":4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-star/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-25/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-star/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">star</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
