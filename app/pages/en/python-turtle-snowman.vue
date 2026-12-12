<script setup lang="ts">
import site from '#content-data/site.json'

// English single-question page. Self-contained: one shape, English copy.
const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-snowman/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Snowman in Python Turtle"
const DESC = "How to draw a snowman in Python turtle: stack three filled circles big to small, then add coal eyes, a carrot nose and buttons. Full code and tips."

const CODE = "import turtle as t\n\nt.speed(0)\nt.hideturtle()\n\n# one snowball = a filled circle centred on (x, y)\ndef ball(x, y, r, pen):\n    t.penup(); t.goto(x, y - r); t.pendown()\n    t.pencolor(pen); t.fillcolor(\"white\")\n    t.begin_fill(); t.circle(r); t.end_fill()\n\nball(0, -120, 80, \"lightblue\")   # bottom, biggest\nball(0, 40, 55, \"lightblue\")     # middle\nball(0, 150, 38, \"lightblue\")    # head\n\n# two coal eyes\nt.penup(); t.goto(-12, 165); t.dot(8, \"black\")\nt.penup(); t.goto(12, 165); t.dot(8, \"black\")\n\n# carrot nose: a small orange triangle pointing right\nt.penup(); t.goto(0, 150); t.setheading(0); t.pendown()\nt.pencolor(\"orange\"); t.fillcolor(\"orange\"); t.begin_fill()\nfor _ in range(3):\n    t.fd(26); t.left(120)\nt.end_fill()\n\n# three coal buttons down the middle\nfor by in [10, -20, -50]:\n    t.penup(); t.goto(0, by); t.dot(7, \"black\")"

const CODE_HTML = "import turtle as t\n\nt.speed(0)\nt.hideturtle()\n\n# one snowball = a filled circle centred on (x, y)\ndef ball(x, y, r, pen):\n    t.penup(); t.goto(x, y - r); t.pendown()\n    t.pencolor(pen); t.fillcolor(&quot;white&quot;)\n    t.begin_fill(); t.circle(r); t.end_fill()\n\nball(0, -120, 80, &quot;lightblue&quot;)   # bottom, biggest\nball(0, 40, 55, &quot;lightblue&quot;)     # middle\nball(0, 150, 38, &quot;lightblue&quot;)    # head\n\n# two coal eyes\nt.penup(); t.goto(-12, 165); t.dot(8, &quot;black&quot;)\nt.penup(); t.goto(12, 165); t.dot(8, &quot;black&quot;)\n\n# carrot nose: a small orange triangle pointing right\nt.penup(); t.goto(0, 150); t.setheading(0); t.pendown()\nt.pencolor(&quot;orange&quot;); t.fillcolor(&quot;orange&quot;); t.begin_fill()\nfor _ in range(3):\n    t.fd(26); t.left(120)\nt.end_fill()\n\n# three coal buttons down the middle\nfor by in [10, -20, -50]:\n    t.penup(); t.goto(0, by); t.dot(7, &quot;black&quot;)"

const BODY_HTML = "<p>A snowman is one of the easiest winter drawings to make with the turtle: it is just three white circles stacked from big to small, with a couple of black dots for eyes and buttons and a little orange triangle for a carrot nose. Once you notice that the body is really the same circle drawn at three sizes, the whole picture becomes a handful of lines.</p>\n          <p>The trick is to draw each snowball as a filled circle centred on a point, so the three balls line up on the vertical axis. Draw the biggest ball at the bottom, a medium one in the middle and the smallest as the head, and the three silhouettes read as a snowman straight away.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>" + CODE_HTML + "</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>def ball(x, y, r, pen)</code> is a small helper that draws one filled circle of radius <code>r</code> centred on <code>(x, y)</code>.</li><li><code>t.goto(x, y - r)</code> moves the turtle to the bottom of the circle first, because <code>t.circle(r)</code> draws upward from where the turtle stands.</li><li><code>t.begin_fill()</code> and <code>t.end_fill()</code> surround <code>t.circle(r)</code> so the inside of the ball is filled white.</li><li>three calls with radius 80, 55 and 38 stack the balls upward, each smaller than the one below, which gives the snowman its taper.</li><li><code>t.dot(8, &quot;black&quot;)</code> drops a filled dot without drawing a line \u2014 perfect for eyes and buttons.</li><li>the carrot nose is a tiny orange triangle drawn with <code>t.fd(26); t.left(120)</code> three times.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Define the ball helper.</strong> Write a function that lifts the pen, jumps to the bottom of the circle, and fills a circle of a given radius.</li><li><strong>Stack three snowballs.</strong> Call <code>ball()</code> three times at rising heights with shrinking radii (80 \u2192 55 \u2192 38).</li><li><strong>Add the face.</strong> Drop two black dots for eyes and a small orange triangle for the carrot nose.</li><li><strong>Add the buttons.</strong> Loop over three heights and drop a black dot at each to make the coal buttons.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Calling <code>t.circle(r)</code> without moving down by <code>r</code> first \u2014 the ball is drawn above your point and the snowman drifts upward.</li><li>Forgetting <code>t.begin_fill()</code> / <code>t.end_fill()</code> \u2014 you get an outline instead of a solid ball.</li><li>Making the head bigger than the body \u2014 the snowman looks top-heavy.</li><li>Using <code>t.write</code> instead of <code>t.dot</code> for the eyes \u2014 dots fill cleanly while text is hard to size.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change the pen colour to a light grey for a frostier look, or add a red scarf by filling a thin rectangle across the neck. Add a top hat with two stacked filled rectangles above the head, or turn the carrot into a black dot for a different nose.</p>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I draw a snowman in Python turtle?</h3>\n          <p>Stack three filled white circles from big to small on the vertical axis, add two black dots for eyes, a small orange triangle for the nose, and a column of black dots for buttons. The example above does it all with one helper function.</p>\n          <h3>Why do I move down by the radius before drawing a circle?</h3>\n          <p><code>t.circle(r)</code> draws upward from the turtle's current position, so jumping down by <code>r</code> first makes the circle centred on your target point instead of sitting above it.</p>\n          <h3>How do I make the snowman bigger?</h3>\n          <p>Raise the radii in the three <code>ball(...)</code> calls (80, 55, 38). Keep them in the same big-to-small order and adjust the heights so the balls still touch.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>New to turtle colours? Start with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, try the <a href=\"/en/python-turtle-cheatsheet/\">command cheat sheet</a>, then browse the <a href=\"/\">Python turtle tutorials</a>.</p>"
const FAQ: [string,string][] = [["How do I draw a snowman in Python turtle?", "Stack three filled white circles from big to small on the vertical axis, add two black dots for eyes, a small orange triangle for the nose, and a column of black dots for buttons. The example above does it all with one helper function."], ["Why do I move down by the radius before drawing a circle?", "<code>t.circle(r)</code> draws upward from the turtle's current position, so jumping down by <code>r</code> first makes the circle centred on your target point instead of sitting above it."], ["How do I make the snowman bigger?", "Raise the radii in the three <code>ball(...)</code> calls (80, 55, 38). Keep them in the same big-to-small order and adjust the heights so the balls still touch."]]
const STEPS = [{"name": "Define the ball helper", "text": "Define the ball helper. Write a function that lifts the pen, jumps to the bottom of the circle, and fills a circle of a given radius.", "pos": 1}, {"name": "Stack three snowballs", "text": "Stack three snowballs. Call ball() three times at rising heights with shrinking radii (80 to 55 to 38).", "pos": 2}, {"name": "Add the face", "text": "Add the face. Drop two black dots for eyes and a small orange triangle for the carrot nose.", "pos": 3}, {"name": "Add the buttons", "text": "Add the buttons. Loop over three heights and drop a black dot at each to make the coal buttons.", "pos": 4}]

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
    { rel: 'alternate', hreflang: 'en', href: "https://www.pythonturtle100.com/en/python-turtle-snowman/" },
    { rel: 'alternate', hreflang: 'x-default', href: "https://www.pythonturtle100.com/en/python-turtle-snowman/" }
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
              2026-12-12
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
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">snowman</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
