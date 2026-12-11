<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Self-contained: one shape, English copy.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-snowflake/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Snowflake in Python Turtle"
const DESC = "A snowflake has six identical arms, and turtle makes that trivial: draw one arm, turn 60 degrees, repeat six times. Here is the python turtle snowflake code and why 60 works."

const CODE = "import turtle as t\n\nfor _ in range(6):\n    t.fd(90)\n    t.backward(90)\n    t.lt(60)"
const BODY_HTML = "<p>A snowflake is a perfect first symmetry project: it is one arm copied six times around a centre. Because the six arms are identical and evenly spaced, you only have to describe one arm and then rotate the paper between copies.</p>\n          <p>The whole snowflake is a single short loop. Each pass draws a line out from the centre and back, then turns the turtle 60\u00b0 so the next arm points in a new direction.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\nfor _ in range(6):\n    t.fd(90)\n    t.backward(90)\n    t.lt(60)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>for _ in range(6)</code> repeats the arm six times, because a snowflake has sixfold symmetry.</li><li><code>t.fd(90)</code> draws the arm outward from the centre to the tip.</li><li><code>t.backward(90)</code> returns along the same line to the centre, so the next arm starts from the middle again.</li><li><code>t.lt(60)</code> rotates 60\u00b0 before the next arm \u2014 six 60\u00b0 turns add up to 360\u00b0, filling a full circle.</li><li>Why 60 and not 360/6 = 60: exactly, six arms divided into 360\u00b0 gives 60\u00b0 between neighbours, so every arm is evenly spaced.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Draw one arm.</strong> Move forward 90 to make a spoke, then backward 90 to come home.</li><li><strong>Turn a sixth of the way.</strong> Turn left 60\u00b0 so the next arm is evenly spaced.</li><li><strong>Repeat six times.</strong> Wrap both steps in <code>for _ in range(6)</code> and the arms close the circle.</li><li><strong>Add branches.</strong> Inside the loop, before the 60\u00b0 turn, draw two short side lines at 45\u00b0 to make V-shaped twigs.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Turning 90\u00b0 instead of 60\u00b0 \u2014 that makes a cross with four arms, not a snowflake.</li><li>Forgetting <code>t.backward(90)</code> \u2014 the arms drift outward instead of radiating from one centre.</li><li>Looping five or seven times \u2014 five 60\u00b0 turns leave a 60\u00b0 gap; the shape won't be symmetric.</li><li>Turning outside the loop \u2014 every arm lands on the same line.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Try <code>t.pencolor(\"deepskyblue\")</code> for a frosty look. Then add a small branch inside the loop: after <code>t.fd(60)</code>, turn 45\u00b0, draw 20 pixels, come back, and undo the turn. That turns each spoke into a feathered arm.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a snowflake in Python turtle?</h3>\n          <p>Use <code>for _ in range(6): t.fd(90); t.backward(90); t.lt(60)</code>. Six evenly spaced arms of 60\u00b0 each radiate from one centre and close a full circle.</p>\n          <h3>Why do snowflakes use 60 degrees?</h3>\n          <p>A snowflake has six identical arms. Dividing the full 360\u00b0 by six gives 60\u00b0, so turning 60\u00b0 between arms places each one at the same distance around the centre.</p>\n          <h3>How do I add branches to the snowflake arms?</h3>\n          <p>Inside the loop, partway along the forward stroke, turn 45\u00b0, draw a short line, and turn back. Doing that on both sides of each arm gives the classic feathered snowflake look.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a snowflake in Python turtle?", "Use <code>for _ in range(6): t.fd(90); t.backward(90); t.lt(60)</code>. Six evenly spaced arms of 60° each radiate from one centre and close a full circle."], ["Why do snowflakes use 60 degrees?", "A snowflake has six identical arms. Dividing the full 360° by six gives 60°, so turning 60° between arms places each one at the same distance around the centre."], ["How do I add branches to the snowflake arms?", "Inside the loop, partway along the forward stroke, turn 45°, draw a short line, and turn back. Doing that on both sides of each arm gives the classic feathered snowflake look."]]
const STEPS = [{"name": "Draw one arm", "text": "Draw one arm. Move forward 90 to make a spoke, then backward 90 to come home.", "pos": 1}, {"name": "Turn a sixth of the way", "text": "Turn a sixth of the way. Turn left 60° so the next arm is evenly spaced.", "pos": 2}, {"name": "Repeat six times", "text": "Repeat six times. Wrap both steps in for _ in range(6) and the arms close the circle.", "pos": 3}, {"name": "Add branches", "text": "Add branches. Inside the loop, before the 60° turn, draw two short side lines at 45° to make V-shaped twigs.", "pos": 4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-snowflake/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-snowflake/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">snowflake</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
