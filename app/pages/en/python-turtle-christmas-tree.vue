<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Self-contained: one shape, English copy.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-christmas-tree/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Christmas Tree in Python Turtle"
const DESC = "A Christmas tree is just three shrinking triangles stacked on a trunk, with a five-point star on top. Here is the short turtle code and why each triangle sits where it does."

const CODE = "import turtle as t\n\ndef triangle(size, y):\n    t.penup(); t.goto(-size/2, y); t.pendown()\n    for _ in range(3):\n        t.fd(size); t.lt(120)\n\n# stack three shrinking triangles to form the tree\ntriangle(180, 0)   # bottom, widest\ntriangle(140, 60)  # middle\ntriangle(100, 120) # top, narrowest\n# trunk\nt.penup(); t.goto(-20, -60); t.pendown()\nt.fillcolor(\"brown\"); t.begin_fill()\nfor _ in range(2):\n    t.fd(40); t.lt(90); t.fd(60); t.lt(90)\nt.end_fill()\n# star on top\nt.penup(); t.goto(0, 150); t.pendown(); t.fillcolor(\"gold\"); t.begin_fill()\nfor _ in range(5):\n    t.fd(25); t.rt(144)\nt.end_fill()"
const BODY_HTML = "<p>A Christmas tree is one of the friendliest things you can draw with the turtle: it is a stack of ever smaller triangles sitting on a brown trunk, topped with a little gold star. Once you see that the tree is really a loop of triangles, the whole drawing becomes a handful of lines.</p>\n          <p>The trick is that every triangle is drawn the same way and only its size and height change. Draw a wide triangle at the bottom, a medium one in the middle, and a narrow one at the top, and the three silhouettes read as a pine tree straight away.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\ndef triangle(size, y):\n    t.penup(); t.goto(-size/2, y); t.pendown()\n    for _ in range(3):\n        t.fd(size); t.lt(120)\n\n# stack three shrinking triangles to form the tree\ntriangle(180, 0)   # bottom, widest\ntriangle(140, 60)  # middle\ntriangle(100, 120) # top, narrowest\n# trunk\nt.penup(); t.goto(-20, -60); t.pendown()\nt.fillcolor(&quot;brown&quot;); t.begin_fill()\nfor _ in range(2):\n    t.fd(40); t.lt(90); t.fd(60); t.lt(90)\nt.end_fill()\n# star on top\nt.penup(); t.goto(0, 150); t.pendown(); t.fillcolor(&quot;gold&quot;); t.begin_fill()\nfor _ in range(5):\n    t.fd(25); t.rt(144)\nt.end_fill()</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>def triangle(size, y)</code> is a small helper that draws one upward triangle of a given <code>size</code> with its base at height <code>y</code>.</li><li><code>t.goto(-size/2, y)</code> moves the turtle to the bottom-left corner so the triangle is centred on the vertical axis.</li><li><code>for _ in range(3): t.fd(size); t.lt(120)</code> walks three equal sides, turning 120\u00b0 each time \u2014 three 120\u00b0 turns add up to 360\u00b0, closing the triangle.</li><li>three explicit calls — <code>triangle(180, 0)</code>, <code>triangle(140, 60)</code>, <code>triangle(100, 120)</code> — stack the triangles upward, each 60 pixels higher than the last.</li><li>making each triangle 40 pixels narrower than the one below (<code>180</code> → <code>140</code> → <code>100</code>) gives the cone shape.</li><li><code>t.rt(144)</code> in the star loop is the same 144\u00b0 that draws any five-pointed star.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Define the triangle helper.</strong> Write a function that lifts the pen, jumps to the base corner, and draws three sides turning 120\u00b0 each.</li><li><strong>Stack three triangles.</strong> Call <code>triangle()</code> three times at heights 0, 60 and 120, shrinking the size each time (180 → 140 → 100) so the tree tapers to a point.</li><li><strong>Add the trunk.</strong> Move to <code>-20, -60</code> and fill a small 40\u00d760 brown rectangle under the lowest triangle.</li><li><strong>Top it with a star.</strong> Move to the top point, fill gold, and draw a five-point star with <code>t.fd(25); t.rt(144)</code> five times.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Forgetting <code>t.penup()</code> before moving \u2014 you get a long stray line from the trunk to the star.</li><li>Turning 60\u00b0 instead of 120\u00b0 inside the triangle \u2014 that draws a hexagon, not a triangle.</li><li>Stacking the triangles downward (negative <code>y</code>) \u2014 the tree ends up upside down.</li><li>Making every triangle the same size \u2014 the shape becomes a lump, not a pine tree.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Swap the colors with <code>t.fillcolor(\"green\")</code> in the triangle helper and remember to <code>t.begin_fill()</code> / <code>t.end_fill()</code> around each triangle. Change the numbers in <code>[0, 60, 120]</code> to move the levels, or add a fourth triangle to make a taller tree.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a Christmas tree in Python turtle?</h3>\n          <p>Stack three shrinking triangles with a small loop, add a filled brown rectangle as the trunk, and draw a small five-point star on top. The example above does all three with one helper function.</p>\n          <h3>Why do the turtle turns in a triangle add up to 120?</h3>\n          <p>An equilateral triangle has three 60\u00b0 corners, so the turtle turns its outer angle of 120\u00b0 at each corner. Three turns of 120\u00b0 total 360\u00b0, which always brings the heading back to the start.</p>\n          <h3>How do I make the tree bigger?</h3>\n          <p>Change the base size in the <code>triangle(...)</code> calls. Raising the 180 makes every triangle wider and taller; you can also raise the 60s in the height list to spread the levels further apart.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colors? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a Christmas tree in Python turtle?", "Stack three shrinking triangles with a small loop, add a filled brown rectangle as the trunk, and draw a small five-point star on top. The example above does all three with one helper function."], ["Why do the turtle turns in a triangle add up to 120?", "An equilateral triangle has three 60° corners, so the turtle turns its outer angle of 120° at each corner. Three turns of 120° total 360°, which always brings the heading back to the start."], ["How do I make the tree bigger?", "Change the base size in the <code>triangle(...)</code> calls. Raising the 180 makes every triangle wider and taller; you can also raise the 60s in the height list to spread the levels further apart."]]
const STEPS = [{"name": "Define the triangle helper", "text": "Define the triangle helper. Write a function that lifts the pen, jumps to the base corner, and draws three sides turning 120° each.", "pos": 1}, {"name": "Stack three triangles", "text": "Stack three triangles. Loop over the heights 0, 60 and 120, shrinking the size each time (180 → 140 → 100) so the tree tapers to a point.", "pos": 2}, {"name": "Add the trunk", "text": "Add the trunk. Move to -20, -60 and fill a small 40×60 brown rectangle under the lowest triangle.", "pos": 3}, {"name": "Top it with a star", "text": "Top it with a star. Move to the top point, fill gold, and draw a five-point star with t.fd(25); t.rt(144) five times.", "pos": 4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-christmas-tree/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-christmas-tree/" }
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">tree</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
