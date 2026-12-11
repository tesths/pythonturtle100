<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Self-contained: one shape, English copy.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-pumpkin/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Pumpkin in Python Turtle"
const DESC = "A pumpkin is a filled orange circle with a few curved ribs and a green stem on top. This short python turtle pumpkin code shows how t.circle and a couple of arcs build the shape."

const CODE = "import turtle as t\n\n# round orange body\nt.fillcolor(\"orange\"); t.begin_fill()\nt.circle(70)\nt.end_fill()\n# curved ribs for depth\nt.pencolor(\"darkorange\")\nfor x in (-35, 0, 35):\n    t.penup(); t.goto(x, 45); t.setheading(-70); t.pendown()\n    t.circle(80, 130)\n# green stem on top\nt.penup(); t.goto(0, 70); t.pendown(); t.fillcolor(\"green\"); t.begin_fill()\nfor _ in range(2):\n    t.fd(25); t.lt(90); t.fd(10); t.lt(90)\nt.end_fill()"
const BODY_HTML = "<p>A pumpkin looks round and chunky, but with the turtle it is really a filled orange circle with a few curved lines drawn over it to suggest the ribs, plus a small green stem sticking up from the top.</p>\n          <p>The key tool is <code>t.circle</code>. With a single number it draws a full circle; with a second number it draws only part of the circle \u2014 an arc \u2014 which is exactly what you need for the curved ribs.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\n# round orange body\nt.fillcolor(&quot;orange&quot;); t.begin_fill()\nt.circle(70)\nt.end_fill()\n# curved ribs for depth\nt.pencolor(&quot;darkorange&quot;)\nfor x in (-35, 0, 35):\n    t.penup(); t.goto(x, 45); t.setheading(-70); t.pendown()\n    t.circle(80, 130)\n# green stem on top\nt.penup(); t.goto(0, 70); t.pendown(); t.fillcolor(&quot;green&quot;); t.begin_fill()\nfor _ in range(2):\n    t.fd(25); t.lt(90); t.fd(10); t.lt(90)\nt.end_fill()</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>t.fillcolor(\"orange\")</code> followed by <code>t.begin_fill()</code> prepares the turtle to fill the shape it is about to draw.</li><li><code>t.circle(70)</code> draws a full circle of radius 70 \u2014 the round body of the pumpkin.</li><li><code>t.end_fill()</code> pours the orange colour into that circle.</li><li><code>t.circle(80, 130)</code> draws a 130\u00b0 arc of a larger circle, which reads as a curved rib across the body.</li><li><code>t.setheading(-70)</code> before each rib tilts the turtle so the arc sweeps across the pumpkin instead of around it.</li><li>The final filled rectangle at the top is the green stem.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Draw the orange body.</strong> Fill a <code>t.circle(70)</code> so you get a solid round pumpkin.</li><li><strong>Add curved ribs.</strong> For each of three x-positions, jump to the top of the body, tilt the heading, and draw a partial arc with <code>t.circle(80, 130)</code>.</li><li><strong>Draw the stem.</strong> Move above the body and fill a small green rectangle as the stalk.</li><li><strong>Adjust the look.</strong> Change <code>130</code> to make the ribs shorter or longer curves.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Forgetting <code>t.begin_fill()</code> before <code>t.circle</code> \u2014 the shape stays hollow.</li><li>Calling <code>t.end_fill()</code> before the circle is drawn \u2014 nothing gets coloured in.</li><li>Drawing the stem before the body \u2014 the stem ends up hidden behind the orange fill.</li><li>Using <code>circle(80, 130)</code> without moving the pen first \u2014 the arc starts wherever the turtle happens to be.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Swap in <code>t.fillcolor(\"darkorange\")</code> for a deeper pumpkin, or change <code>t.circle(70)</code> to <code>t.circle(90)</code> for a bigger one. Add a second arc set closer together to get more ribs.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a pumpkin in Python turtle?</h3>\n          <p>Fill a circle with <code>t.begin_fill(); t.circle(70); t.end_fill()</code> in orange, then draw a few partial arcs with <code>t.circle(80, 130)</code> for the ribs and a small green rectangle for the stem.</p>\n          <h3>What does the second number in t.circle do?</h3>\n          <p>The second argument is the angle in degrees to sweep. <code>t.circle(80, 130)</code> draws only a 130\u00b0 arc instead of a full 360\u00b0 circle, which is how the curved ribs are made.</p>\n          <h3>How do I make the pumpkin rounder or wider?</h3>\n          <p>Increase the radius in <code>t.circle(70)</code> to enlarge it. To make it wider than it is tall, combine two arcs or scale the x-movement between the ribs.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a pumpkin in Python turtle?", "Fill a circle with <code>t.begin_fill(); t.circle(70); t.end_fill()</code> in orange, then draw a few partial arcs with <code>t.circle(80, 130)</code> for the ribs and a small green rectangle for the stem."], ["What does the second number in t.circle do?", "The second argument is the angle in degrees to sweep. <code>t.circle(80, 130)</code> draws only a 130° arc instead of a full 360° circle, which is how the curved ribs are made."], ["How do I make the pumpkin rounder or wider?", "Increase the radius in <code>t.circle(70)</code> to enlarge it. To make it wider than it is tall, combine two arcs or scale the x-movement between the ribs."]]
const STEPS = [{"name": "Draw the orange body", "text": "Draw the orange body. Fill a t.circle(70) so you get a solid round pumpkin.", "pos": 1}, {"name": "Add curved ribs", "text": "Add curved ribs. For each of three x-positions, jump to the top of the body, tilt the heading, and draw a partial arc with t.circle(80, 130).", "pos": 2}, {"name": "Draw the stem", "text": "Draw the stem. Move above the body and fill a small green rectangle as the stalk.", "pos": 3}, {"name": "Adjust the look", "text": "Adjust the look. Change 130 to make the ribs shorter or longer curves.", "pos": 4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-pumpkin/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-pumpkin/" }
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
              2026-12-11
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">pumpkin</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
