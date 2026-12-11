<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Self-contained: one shape, English copy.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-heart/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Heart in Python Turtle"
const DESC = "The classic python turtle heart is two arcs and two straight lines: circle(r,200) on each side meets the point at the bottom. Here is the exact code and how the angles line up."

const CODE = "import turtle as t\n\nt.pencolor(\"red\"); t.fillcolor(\"red\")\nt.begin_fill()\nt.left(140)\nt.fd(113)\nt.circle(-90, 200)\nt.setheading(60)\nt.circle(-90, 200)\nt.fd(112)\nt.end_fill()"
const BODY_HTML = "<p>The heart is one of the most satisfying shapes to draw because it comes out of just four turtle moves: two big arcs for the rounded lobes and two straight runs that meet at the bottom point.</p>\n          <p>The magic is in the two <code>t.circle</code> calls that draw 200\u00b0 of a large circle. The arcs curl inward and meet the straight edges, so the whole thing closes into a heart \u2014 no maths formulas needed.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\nt.pencolor(&quot;red&quot;); t.fillcolor(&quot;red&quot;)\nt.begin_fill()\nt.left(140)\nt.fd(113)\nt.circle(-90, 200)\nt.setheading(60)\nt.circle(-90, 200)\nt.fd(112)\nt.end_fill()</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>t.left(140)</code> points the turtle up and to the left so the first straight run becomes the left side of the heart.</li><li><code>t.fd(113)</code> draws that straight left edge down toward the bottom point.</li><li><code>t.circle(-90, 200)</code> with a negative radius draws a 200\u00b0 arc clockwise \u2014 a big rounded lobe.</li><li><code>t.setheading(60)</code> resets the heading so the second lobe mirrors the first.</li><li>The second <code>t.circle(-90, 200)</code> and the final <code>t.fd(112)</code> draw the right lobe and right edge, meeting back at the start.</li><li>The numbers 113 and 112 are almost equal on purpose: the two straight sides should be the same length so the heart sits level.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Start turned left.</strong> <code>t.left(140)</code> aims the first straight edge down to the left.</li><li><strong>Draw the left edge and lobe.</strong> Go forward 113, then sweep a 200\u00b0 arc with <code>t.circle(-90, 200)</code>.</li><li><strong>Mirror the right side.</strong> Set the heading to 60\u00b0, sweep the same arc again, and run forward 112.</li><li><strong>Fill it red.</strong> Wrap the whole sequence in <code>t.begin_fill()</code> / <code>t.end_fill()</code> with <code>t.fillcolor(\"red\")</code>.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Using a positive radius in <code>t.circle(90, 200)</code> \u2014 the arc curls the wrong way and the heart breaks open.</li><li>Filling without <code>t.begin_fill()</code> before the first move \u2014 the shape stays an outline.</li><li>Changing only one of the 113 / 112 lengths \u2014 the two sides no longer meet evenly.</li><li>Starting the fill inside the arcs instead of before the first <code>t.left</code>.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change the arc angle from 200 to 180 for a wider, rounder heart, or raise the radius in <code>t.circle(-90, 200)</code> for bigger lobes. Try <code>t.fillcolor(\"pink\")</code> for a softer look.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a heart in Python turtle?</h3>\n          <p>Turn left 140\u00b0, go forward 113, sweep a 200\u00b0 arc with <code>t.circle(-90, 200)</code>, reset the heading to 60\u00b0, sweep the same arc again, and go forward 112 \u2014 then fill it red.</p>\n          <h3>Why is the radius negative in t.circle(-90, 200)?</h3>\n          <p>A negative radius makes the turtle sweep the arc clockwise. That direction is what curls each lobe inward so the two arcs meet the straight edges and close into a heart.</p>\n          <h3>How do I make the heart bigger or wider?</h3>\n          <p>Increase the 113 and 112 side lengths together and raise the radius in <code>t.circle(-90, 200)</code>. Change the 200\u00b0 arc to 180\u00b0 if you want a rounder, wider heart.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a heart in Python turtle?", "Turn left 140°, go forward 113, sweep a 200° arc with <code>t.circle(-90, 200)</code>, reset the heading to 60°, sweep the same arc again, and go forward 112 — then fill it red."], ["Why is the radius negative in t.circle(-90, 200)?", "A negative radius makes the turtle sweep the arc clockwise. That direction is what curls each lobe inward so the two arcs meet the straight edges and close into a heart."], ["How do I make the heart bigger or wider?", "Increase the 113 and 112 side lengths together and raise the radius in <code>t.circle(-90, 200)</code>. Change the 200° arc to 180° if you want a rounder, wider heart."]]
const STEPS = [{"name": "Start turned left", "text": "Start turned left. t.left(140) aims the first straight edge down to the left.", "pos": 1}, {"name": "Draw the left edge and lobe", "text": "Draw the left edge and lobe. Go forward 113, then sweep a 200° arc with t.circle(-90, 200).", "pos": 2}, {"name": "Mirror the right side", "text": "Mirror the right side. Set the heading to 60°, sweep the same arc again, and run forward 112.", "pos": 3}, {"name": "Fill it red", "text": "Fill it red. Wrap the whole sequence in t.begin_fill() / t.end_fill() with t.fillcolor(\"red\").", "pos": 4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-heart/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-heart/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">heart</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
