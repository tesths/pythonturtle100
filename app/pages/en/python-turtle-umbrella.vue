<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-umbrella/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw an Umbrella in Python Turtle"
const DESC = "An umbrella is a scalloped canopy of arcs plus a handle. Using negative-radius arcs lets one half-circle follow another in the same direction — here is how it comes together."

const CODE = "import turtle as t\nt.circle(-30, 90)\nt.rt(180)\nt.circle(-30, 180)\nt.rt(180)\nt.circle(90, 180)\nt.rt(180)\nt.circle(-30, 180)\nt.rt(180)\nt.circle(-30, 90)\nt.rt(90)\nt.fd(100)\nt.circle(-10, 180)"
const BODY_HTML = "<p>The canopy is a few arcs of different radii that join into a half-dome with a wavy edge. Then the turtle turns to draw the straight handle and a small hook at the end.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\nt.circle(-30, 90)\nt.rt(180)\nt.circle(-30, 180)\nt.rt(180)\nt.circle(90, 180)\nt.rt(180)\nt.circle(-30, 180)\nt.rt(180)\nt.circle(-30, 90)\nt.rt(90)\nt.fd(100)\nt.circle(-10, 180)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>t.circle(-r, angle)</code> draws an arc; a negative radius curves to the other side.</li><li>Different radii (<code>-30</code>, <code>90</code>) shape the scalloped canopy.</li><li><code>t.rt(180)</code> flips direction between arcs.</li><li><code>t.fd(100)</code> draws the handle; <code>t.circle(-10, 180)</code> makes the hook.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Shape the canopy.</strong> A sequence of arcs with radii -30 and 90 builds the domed, wavy canopy.</li><li><strong>Turn to the handle.</strong> <code>t.rt(90)</code> then <code>t.fd(100)</code> draws the straight handle.</li><li><strong>Hook.</strong> <code>t.circle(-10, 180)</code> adds the little curved handle end.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Using positive radii where negative are needed — arcs curve the wrong way.</li><li>Wrong arc angles — the canopy doesn't close into a dome.</li><li>Forgetting the final hook arc — the handle looks unfinished.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Try changing the canopy radius <code>90</code> to make the umbrella wider or narrower, and adjust the handle length <code>100</code>.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw an umbrella in Python turtle?</h3>\n          <p>Build the canopy from arcs with <code>t.circle(radius, angle)</code> (negative radii for the right curve), then turn and draw a straight handle with <code>t.fd</code>, ending with a small half-circle hook.</p>\n          <h3>What does a negative radius in turtle.circle() do?</h3>\n          <p>A negative radius draws the arc on the opposite side — the centre of the circle moves to the right of the turtle instead of the left, so the arc curves the other way.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw an umbrella in Python turtle?","Build the canopy from arcs with `t.circle(radius, angle)` (negative radii for the right curve), then turn and draw a straight handle with `t.fd`, ending with a small half-circle hook."],["What does a negative radius in turtle.circle() do?","A negative radius draws the arc on the opposite side — the centre of the circle moves to the right of the turtle instead of the left, so the arc curves the other way."]]
const STEPS = [{"name":"Shape the canopy","text":"A sequence of arcs with radii -30 and 90 builds the domed, wavy canopy.","pos":1},{"name":"Turn to the handle","text":"`t.rt(90)` then `t.fd(100)` draws the straight handle.","pos":2},{"name":"Hook","text":"`t.circle(-10, 180)` adds the little curved handle end.","pos":3}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-umbrella/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-67/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-umbrella/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">umbrella</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
