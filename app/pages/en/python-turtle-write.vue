<script setup lang="ts">
import site from '#content-data/site.json'

// English single-topic page: writing text on the turtle canvas.
definePageMeta({ layout: false })

const siteUrl = site.url
const canonicalUrl = siteUrl + '/en/python-turtle-write/'
const ogImage = siteUrl + '/og-default.png'
const TITLE = 'Python Turtle Write Text on Screen — Size, Color & Align'
const DESC =
  'Draw text on the turtle canvas with write(): set the message, font, size, color and align left/center/right, and move the turtle where the words should sit.'

const CODE = "import turtle as t\n\nt.hideturtle()\nt.speed(0)\ncolors = [\"crimson\", \"orange\", \"gold\", \"green\", \"blue\", \"purple\"]\ny = 80\nfor i in range(6):\n    t.penup()\n    t.goto(0, y)\n    t.pendown()\n    t.pencolor(colors[i])\n    t.write(\"PYTHON\", font=(\"Arial\", 30, \"bold\"), align=\"center\")\n    y = y - 30"

const CODE2 = "import turtle as t\n\nt.hideturtle()\nt.speed(0)\nt.penup()\nt.goto(0, 0)\nt.pendown()\nt.pencolor(\"navy\")\nt.write(\"Hello, Turtle!\", font=(\"Arial\", 28, \"bold\"), align=\"center\")"

const BODY_HTML = "<p>The turtle can <em>write</em> as well as draw. A single call to <code>t.write(...)</code> puts text on the canvas exactly where the turtle is standing, using the current pen color as the text color. Once you know the four things every <code>write()</code> call controls \u2014 the message, the font, the size and the alignment \u2014 you can label a diagram, stamp a title, or print a few words in color.</p>\n          <p>This page walks through the exact call <code>t.write(\"Hello\", font=(\"Arial\", 20, \"bold\"), align=\"center\")</code>, explains each part, and ends with a complete program that writes colourful centred words onto the screen.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\nt.hideturtle()\nt.speed(0)\ncolors = [&quot;crimson&quot;, &quot;orange&quot;, &quot;gold&quot;, &quot;green&quot;, &quot;blue&quot;, &quot;purple&quot;]\ny = 80\nfor i in range(6):\n    t.penup()\n    t.goto(0, y)\n    t.pendown()\n    t.pencolor(colors[i])\n    t.write(&quot;PYTHON&quot;, font=(&quot;Arial&quot;, 30, &quot;bold&quot;), align=&quot;center&quot;)\n    y = y - 30</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>t.write(\"PYTHON\", ...)</code> draws the string at the turtle's current position. The text itself is drawn in the current pen color.</li><li><code>font=(\"Arial\", 30, \"bold\")</code> is a three-part tuple: the family name, the size in points, and the weight or style (<code>\"normal\"</code>, <code>\"bold\"</code>, <code>\"italic\"</code>).</li><li><code>align=\"center\"</code> makes the turtle's position the <em>middle</em> of the text, so <code>t.goto(0, y)</code> puts each word centred on the vertical axis. Use <code>\"left\"</code> or <code>\"right\"</code> to anchor a different edge.</li><li><code>t.pencolor(colors[i])</code> before each <code>write()</code> sets the text color \u2014 there is no separate <code>textcolor()</code>.</li><li><code>t.hideturtle()</code> keeps the little arrow out of the picture, and <code>t.speed(0)</code> makes the drawing instant.</li><li><code>t.penup()</code> and <code>t.pendown()</code> around the move mean no stray line is drawn from one line of text to the next.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Pick a spot.</strong> Use <code>t.penup()</code>, <code>t.goto(x, y)</code> and <code>t.pendown()</code> to move the turtle where the text should appear without drawing a line.</li><li><strong>Choose a color.</strong> Call <code>t.pencolor(\"crimson\")</code> (or any turtle color name) \u2014 the words take that color.</li><li><strong>Call write().</strong> Pass the message, a font tuple and an alignment: <code>t.write(\"Hello\", font=(\"Arial\", 20, \"bold\"), align=\"center\")</code>.</li><li><strong>Repeat for more lines.</strong> Loop with a decreasing <code>y</code> so each line stacks below the last, changing the color each time.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Using <code>t.textcolor()</code> \u2014 no such method. Set <code>t.pencolor()</code> before <code>write()</code> to color the text.</li><li>Passing the font as separate arguments like <code>font=\"Arial\", 20</code> \u2014 it must be one tuple: <code>font=(\"Arial\", 20, \"normal\")</code>.</li><li>Forgetting <code>align</code> \u2014 the default is <code>\"left\"</code>, so a word drawn at <code>(0, 0)</code> runs off to the right instead of being centred.</li><li>Not lifting the pen \u2014 the turtle leaves a line from its last position to the text.</li><li>Writing in white on a white canvas \u2014 the text is invisible; pick a contrasting <code>pencolor</code>.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change the words, the font family (<code>\"Courier\"</code>, <code>\"Times\"</code>) and the size, or try <code>align=\"right\"</code> to see how the same <code>goto</code> position anchors a different edge of the text.</p>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\nt.hideturtle()\nt.speed(0)\nt.penup()\nt.goto(0, 0)\nt.pendown()\nt.pencolor(&quot;navy&quot;)\nt.write(&quot;Hello, Turtle!&quot;, font=(&quot;Arial&quot;, 28, &quot;bold&quot;), align=&quot;center&quot;)</code></pre></div>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>How do I write text in Python turtle?</h3>\n          <p>Call <code>t.write(\"your text\", font=(\"Arial\", 20, \"bold\"), align=\"center\")</code>. The turtle writes at its current position, using the current pen color, so move it with <code>goto</code> first.</p>\n          <h3>How do I change the size of the text?</h3>\n          <p>The second value in the font tuple is the point size: <code>font=(\"Arial\", 30, \"bold\")</code> is bigger than <code>(\"Arial\", 12, \"normal\")</code>.</p>\n          <h3>How do I color the text?</h3>\n          <p>Set <code>t.pencolor(\"red\")</code> before calling <code>write()</code>. There is no separate text-color method \u2014 the words are drawn in the current pen color.</p>\n          <h3>How do I center text on the screen?</h3>\n          <p>Use <code>align=\"center\"</code> and move the turtle to the horizontal centre with <code>t.goto(0, y)</code>. The turtle position becomes the middle of the text instead of its left edge.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>Want to color your text? See the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse all the <a href=\"/\">Python turtle tutorials</a>.</p>"

const FAQ: [string, string][] = [
  ['How do I write text in Python turtle?', 'Call t.write("your text", font=("Arial", 20, "bold"), align="center"). The turtle writes at its current position, using the current pen color, so move it with goto first.'],
  ['How do I change the size of the text?', 'The second value in the font tuple is the point size: font=("Arial", 30, "bold") is bigger than ("Arial", 12, "normal").'],
  ['How do I color the text?', 'Set t.pencolor("red") before calling write(). There is no separate text-color method — the words are drawn in the current pen color.'],
  ['How do I center text on the screen?', 'Use align="center" and move the turtle to the horizontal centre with t.goto(0, y). The turtle position becomes the middle of the text instead of its left edge.']
]
const STEPS = [
  { name: 'Move the turtle', text: 'Lift the pen with t.penup(), move with t.goto(x, y), then put it down with t.pendown() so no line is drawn to the text.', pos: 1 },
  { name: 'Set the color', text: 'Call t.pencolor("crimson") — the text is drawn in the current pen color.', pos: 2 },
  { name: 'Call write()', text: 'Pass the message, a font tuple and an alignment: t.write("Hello", font=("Arial", 20, "bold"), align="center").', pos: 3 },
  { name: 'Stack more lines', text: 'Loop with a decreasing y so each line sits below the last, changing the color each time.', pos: 4 }
]

const TOC = (() => {
  const out: { label: string; id: string; to: string; depth: number }[] = []
  const re = /<h([23])\b[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/gi
  let m
  while ((m = re.exec(BODY_HTML)) !== null) {
    const id = m[2] || ''
    const label = (m[3] || '').replace(/<[^>]+>/g, '').replace(/^#+\s*/, '').trim()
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
    { rel: 'alternate', hreflang: 'en', href: canonicalUrl },
    { rel: 'alternate', hreflang: 'x-default', href: canonicalUrl }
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
        step: STEPS.map(s => ({ '@type': 'HowToStep', name: s.name, text: s.text, position: s.pos }))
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

          <TurtleRunner :code="CODE" title="Colourful centered text" lang="en" />

          <div class="post-tags">
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">python</UBadge>
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">turtle</UBadge>
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">write</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
