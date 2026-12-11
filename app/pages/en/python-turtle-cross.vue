<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Same component structure and prose styles
// (.post-content) as the Chinese question pages, English copy, no Chinese nav.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-cross/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Cross (Plus Sign) in Python Turtle"
const DESC = "A cross is four equal arms meeting at one centre. The trick is returning to the centre after each arm — forward, then straight back — and turning 90° between arms."

const CODE = "# Without a loop\nimport turtle as t\n\nt.fd(100)\nt.bk(100)\nt.rt(90)\nt.fd(100)\nt.bk(100)\nt.rt(90)\nt.fd(100)\nt.bk(100)\nt.rt(90)\nt.fd(100)\nt.bk(100)\nt.rt(90)\n\n# With a loop\n\nfor i in range(4):\n    t.fd(100)\n    t.bk(100)\n    t.rt(90)"
const BODY_HTML = "<p>The cross is four equal lines all starting from the same centre, pointing right, down, left and up. After each arm the turtle comes back to the centre and turns 90 degrees.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code># Without a loop\nimport turtle as t\n\nt.fd(100)\nt.bk(100)\nt.rt(90)\nt.fd(100)\nt.bk(100)\nt.rt(90)\nt.fd(100)\nt.bk(100)\nt.rt(90)\nt.fd(100)\nt.bk(100)\nt.rt(90)\n\n# With a loop\n\nfor i in range(4):\n    t.fd(100)\n    t.bk(100)\n    t.rt(90)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>t.fd(100)</code> draws an arm outward from the centre.</li><li><code>t.bk(100)</code> returns along the same line to the centre.</li><li><code>t.rt(90)</code> turns before the next arm.</li><li><code>for i in range(4)</code> repeats for the four directions.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Draw an arm out.</strong> <code>t.fd(100)</code> draws one arm from the centre.</li><li><strong>Come straight back.</strong> <code>t.bk(100)</code> retraces the same line to the centre so all arms share one endpoint.</li><li><strong>Turn 90 degrees.</strong> <code>t.rt(90)</code> points the turtle toward the next direction.</li><li><strong>Repeat four times.</strong> Four arms at 90° each cover right, down, left and up.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Forgetting <code>t.bk(100)</code> — the arms won't share a centre.</li><li>Turning a wrong angle — the arms won't line up at 90° intervals.</li><li>Looping a number other than 4.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change the arm length (<code>100</code>) to make a bigger or smaller cross. Try turning 60° with <code>range(6)</code> to make a six-armed star instead.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a cross in Python turtle?</h3>\n          <p>Loop 4 times: <code>t.fd(100); t.bk(100); t.rt(90)</code>. Each arm goes out and comes back to the centre, then the turtle turns 90 degrees.</p>\n          <h3>Why use backward() to draw a cross?</h3>\n          <p><code>backward()</code> retraces the same line, returning the turtle to the centre so every arm starts from the same point — that is what makes it a cross.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a cross in Python turtle?","Loop 4 times: `t.fd(100); t.bk(100); t.rt(90)`. Each arm goes out and comes back to the centre, then the turtle turns 90 degrees."],["Why use backward() to draw a cross?","`backward()` retraces the same line, returning the turtle to the centre so every arm starts from the same point — that is what makes it a cross."]]
const STEPS = [{"name":"Draw an arm out","text":"`t.fd(100)` draws one arm from the centre.","pos":1},{"name":"Come straight back","text":"`t.bk(100)` retraces the same line to the centre so all arms share one endpoint.","pos":2},{"name":"Turn 90 degrees","text":"`t.rt(90)` points the turtle toward the next direction.","pos":3},{"name":"Repeat four times","text":"Four arms at 90° each cover right, down, left and up.","pos":4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-cross/" },
    { rel: 'alternate', hreflang: 'zh-CN', href: "https://www.pythonturtle100.com/turtle100-8/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-cross/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">cross</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
