<script setup lang="ts">
import site from '#content-data/site.json'

// ---------------------------------------------------------------------------
// English cheat sheet page: every common Python turtle command, each paired
// with a tiny live demo that runs in the browser through <TurtleRunner>.
// The data board is rendered statically into the template for SSR/SEO.
// ---------------------------------------------------------------------------
definePageMeta({ layout: false })

const siteUrl = site.url
const canonicalUrl = siteUrl + '/en/python-turtle-cheatsheet/'
const ogImage = siteUrl + '/og-default.png'
const TITLE = 'Python Turtle Commands Cheat Sheet — Live Demos'
const DESC =
  'Every common Python turtle command on one page, each with a ▶ Run mini demo that draws in your browser. Movement, pen, colour, text and speed.'

type Command = {
  name: string
  syntax: string
  note: string
  demo: string
}

type Category = {
  id: string
  name: string
  blurb: string
  commands: Command[]
}

const CATEGORIES: Category[] = [
  {
    id: 'movement',
    name: 'Movement',
    blurb: 'Move the turtle around the canvas. These are the commands you will use in almost every program.',
    commands: [
      {
        name: 'forward',
        syntax: 't.forward(100)',
        note: 'Move the turtle forward by the given number of pixels in the direction it is facing. Shown here as fd.',
        demo: `import turtle as t\n\nt.forward(100)\nt.right(90)\nt.forward(60)`
      },
      {
        name: 'backward',
        syntax: 't.backward(80)',
        note: 'Move the turtle backward, drawing a line behind it while the pen is down.',
        demo: `import turtle as t\n\nt.forward(100)\nt.backward(60)`
      },
      {
        name: 'right',
        syntax: 't.right(90)',
        note: 'Turn the turtle clockwise by the given number of degrees, without drawing.',
        demo: `import turtle as t\n\nt.forward(80)\nt.right(90)\nt.forward(80)\nt.right(90)\nt.forward(80)`
      },
      {
        name: 'left',
        syntax: 't.left(90)',
        note: 'Turn the turtle counter-clockwise by the given number of degrees, without drawing.',
        demo: `import turtle as t\n\nt.forward(80)\nt.left(90)\nt.forward(80)\nt.left(90)\nt.forward(80)`
      },
      {
        name: 'goto',
        syntax: 't.goto(80, 60)',
        note: 'Move the turtle straight to an absolute (x, y) point, drawing a line if the pen is down.',
        demo: `import turtle as t\n\nt.goto(80, 60)\nt.goto(160, 0)\nt.goto(0, 0)`
      },
      {
        name: 'setheading',
        syntax: 't.setheading(90)',
        note: 'Point the turtle at an absolute heading in degrees: 0 = east, 90 = north, 180 = west.',
        demo: `import turtle as t\n\nt.setheading(90)\nt.forward(100)\nt.setheading(0)\nt.forward(100)`
      },
      {
        name: 'home',
        syntax: 't.home()',
        note: 'Send the turtle back to the origin (0, 0) and reset its heading to east.',
        demo: `import turtle as t\n\nt.forward(100)\nt.right(90)\nt.forward(80)\nt.home()`
      },
      {
        name: 'circle',
        syntax: 't.circle(80)',
        note: 'Draw a full circle with the given radius. A second number draws only that many degrees.',
        demo: `import turtle as t\n\nt.circle(80)\nt.penup()\nt.goto(0, 0)\nt.pendown()\nt.circle(40)`
      }
    ]
  },
  {
    id: 'pen',
    name: 'Pen control',
    blurb: 'Lift the pen to travel without drawing, change the line thickness, colour and visibility.',
    commands: [
      {
        name: 'penup',
        syntax: 't.penup()',
        note: 'Lift the pen so moving the turtle leaves no line. Alias: pu.',
        demo: `import turtle as t\n\nt.forward(60)\nt.penup()\nt.forward(60)\nt.pendown()\nt.forward(60)`
      },
      {
        name: 'pendown',
        syntax: 't.pendown()',
        note: 'Put the pen back down so the turtle draws again. Alias: pd.',
        demo: `import turtle as t\n\nt.penup()\nt.forward(80)\nt.pendown()\nt.forward(80)`
      },
      {
        name: 'pensize',
        syntax: 't.pensize(6)',
        note: 'Set the width of the pen line in pixels. A bigger number draws a thicker stroke.',
        demo: `import turtle as t\n\nt.pensize(2)\nt.forward(80)\nt.penup()\nt.goto(0, 20)\nt.pendown()\nt.pensize(8)\nt.forward(80)`
      },
      {
        name: 'pencolor',
        syntax: 't.pencolor("red")',
        note: 'Change the colour of the pen line using a colour name.',
        demo: `import turtle as t\n\nt.pencolor('red')\nt.forward(80)\nt.pencolor('blue')\nt.right(90)\nt.forward(80)`
      },
      {
        name: 'hideturtle',
        syntax: 't.hideturtle()',
        note: 'Hide the turtle cursor so only the drawn line is visible. Alias: ht.',
        demo: `import turtle as t\n\nt.hideturtle()\nt.circle(70)`
      }
    ]
  },
  {
    id: 'colour',
    name: 'Colour & fill',
    blurb: 'Set fill colours and fill a closed shape drawn between begin_fill and end_fill.',
    commands: [
      {
        name: 'color',
        syntax: 't.color("green")',
        note: 'Set both the pen and fill colour at once with a single call.',
        demo: `import turtle as t\n\nt.color('green')\nt.fillcolor('lightgreen')\nt.begin_fill()\nt.circle(60)\nt.end_fill()`
      },
      {
        name: 'fillcolor',
        syntax: 't.fillcolor("orange")',
        note: 'Set the colour that begin_fill and end_fill will use to paint the inside of a shape.',
        demo: `import turtle as t\n\nt.fillcolor('orange')\nt.begin_fill()\nfor i in range(4):\n    t.forward(80)\n    t.right(90)\nt.end_fill()`
      },
      {
        name: 'begin_fill / end_fill',
        syntax: 't.begin_fill() … t.end_fill()',
        note: 'Wrap a closed outline between these two calls to fill it with the current fill colour.',
        demo: `import turtle as t\n\nt.pencolor('navy')\nt.fillcolor('gold')\nt.begin_fill()\nt.circle(70)\nt.end_fill()`
      }
    ]
  },
  {
    id: 'text',
    name: 'Text & dots',
    blurb: 'Write text on the canvas and stamp round dots at points along the path.',
    commands: [
      {
        name: 'write',
        syntax: 't.write("Hi")',
        note: 'Write text at the turtle’s current position using the current pen colour.',
        demo: `import turtle as t\n\nt.penup()\nt.goto(-40, 20)\nt.pendown()\nt.pencolor('purple')\nt.write('Hello')`
      },
      {
        name: 'dot',
        syntax: 't.dot(20, "red")',
        note: 'Draw a filled round dot of the given diameter and colour at the turtle’s spot.',
        demo: `import turtle as t\n\nt.penup()\nfor i in range(5):\n    t.dot(18, 'red')\n    t.forward(40)\n    t.dot(18, 'blue')`
      }
    ]
  },
  {
    id: 'speed',
    name: 'Speed',
    blurb: 'Control how fast the turtle draws. Numbers 0 (fastest) through 10 (fast) — 0 draws instantly.',
    commands: [
      {
        name: 'speed',
        syntax: 't.speed(0)',
        note: 'Set the drawing speed. Here the same square is drawn at a quick speed.',
        demo: `import turtle as t\n\nt.speed(0)\nfor i in range(4):\n    t.forward(90)\n    t.right(90)`
      },
      {
        name: 'speed (star)',
        syntax: 't.speed(5)',
        note: 'The speed value changes how many steps the animation takes — try editing the number.',
        demo: `import turtle as t\n\nt.speed(5)\nt.pencolor('orange')\nfor i in range(5):\n    t.forward(100)\n    t.right(144)`
      }
    ]
  }
]

const totalCommands = CATEGORIES.reduce((n, c) => n + c.commands.length, 0)

// --- Reference table (command / purpose / example) -------------------------
const TABLE: { cmd: string, does: string, example: string }[] = [
  { cmd: 'forward(n) / fd', does: 'Move forward n pixels', example: 't.forward(100)' },
  { cmd: 'backward(n) / bk', does: 'Move backward n pixels', example: 't.backward(50)' },
  { cmd: 'right(a) / rt', does: 'Turn clockwise by a degrees', example: 't.right(90)' },
  { cmd: 'left(a) / lt', does: 'Turn counter-clockwise by a degrees', example: 't.left(90)' },
  { cmd: 'goto(x, y)', does: 'Jump to an absolute point', example: 't.goto(50, 50)' },
  { cmd: 'setheading(a)', does: 'Face an absolute heading', example: 't.setheading(90)' },
  { cmd: 'home()', does: 'Return to (0, 0), heading east', example: 't.home()' },
  { cmd: 'circle(r)', does: 'Draw a circle of radius r', example: 't.circle(80)' },
  { cmd: 'penup() / pu', does: 'Lift the pen (no drawing)', example: 't.penup()' },
  { cmd: 'pendown() / pd', does: 'Lower the pen (draw)', example: 't.pendown()' },
  { cmd: 'pensize(w)', does: 'Set line thickness', example: 't.pensize(5)' },
  { cmd: 'pencolor(c)', does: 'Set the line colour', example: 't.pencolor("red")' },
  { cmd: 'fillcolor(c)', does: 'Set the fill colour', example: 't.fillcolor("orange")' },
  { cmd: 'color(c)', does: 'Set pen and fill colour', example: 't.color("green")' },
  { cmd: 'begin_fill()', does: 'Start filling a shape', example: 't.begin_fill()' },
  { cmd: 'end_fill()', does: 'Finish filling a shape', example: 't.end_fill()' },
  { cmd: 'dot(size, c)', does: 'Draw a filled dot', example: 't.dot(20, "red")' },
  { cmd: 'write(text)', does: 'Write text at the turtle', example: 't.write("Hi")' },
  { cmd: 'hideturtle() / ht', does: 'Hide the turtle cursor', example: 't.hideturtle()' },
  { cmd: 'showturtle() / st', does: 'Show the turtle cursor', example: 't.showturtle()' },
  { cmd: 'speed(n)', does: 'Set the drawing speed', example: 't.speed(0)' }
]

// --- FAQ (feeds FAQPage schema) --------------------------------------------
const FAQ = [
  {
    q: 'What are the most important Python turtle commands?',
    a: 'The core set is forward, backward, right, left and circle for movement, plus penup and pendown to control drawing, and pencolor, fillcolor, begin_fill and end_fill for colour. Once you know those, you can draw almost any shape by repeating them in a loop.'
  },
  {
    q: 'How do I try a turtle command without installing Python?',
    a: 'Every command on this page has a live demo. Press ▶ Run below a command and the turtle draws right in your browser. You can edit the numbers in the editor and run again to see how each value changes the result.'
  },
  {
    q: 'What is the difference between backward and left?',
    a: 'backward moves the turtle along its current direction but in the opposite sense, so it still draws a line in line with its heading. left rotates the turtle in place without drawing, changing the heading that later forward or backward calls follow.'
  },
  {
    q: 'How do I fill a shape with colour in turtle?',
    a: 'Draw the closed outline between t.begin_fill() and t.end_fill(), with the fill colour set by t.fillcolor() before you start. For example, call t.fillcolor("orange"), then t.begin_fill(), draw a square, and call t.end_fill() to paint the inside.'
  },
  {
    q: 'What does speed(0) do in Python turtle?',
    a: 'speed(0) means “fastest”: the turtle draws with no animation delay and the figure appears almost instantly. Values from 1 to 10 get progressively faster, with 1 the slowest. The animations on this page honour that behaviour.'
  },
  {
    q: 'Can turtle draw a circle without a loop?',
    a: 'Yes. The single call t.circle(80) draws a complete circle of radius 80. Pass a second argument, such as t.circle(80, 180), to draw just a half circle, or a third argument to control how many line segments approximate it.'
  }
]

// --- SEO -------------------------------------------------------------------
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

const itemListElement = CATEGORIES.flatMap((c, ci) =>
  c.commands.map((cmd, i) => ({
    '@type': 'ListItem',
    position: ci * 100 + i + 1,
    name: cmd.name,
    url: canonicalUrl + '#' + c.id
  }))
)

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
        '@type': 'CollectionPage',
        name: TITLE,
        description: DESC,
        url: canonicalUrl,
        isAccessibleForFree: true,
        creator: { '@type': 'Organization', name: site.title, url: siteUrl },
        mainEntity: {
          '@type': 'ItemList',
          name: 'Python turtle commands',
          numberOfItems: itemListElement.length,
          itemListElement
        }
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      })
    }
  ]
})
</script>

<template>
  <UContainer>
    <UPage>
      <div>
        <UPageHeader
          headline="Python turtle · command reference"
          :title="TITLE"
          :description="DESC"
          class="docs-post-header"
        >
          <template #links>
            <UBadge color="neutral" variant="subtle" icon="i-lucide-calendar-days">
              2026-12-12
            </UBadge>
            <UBadge color="neutral" variant="outline" icon="i-lucide-tag">
              cheatsheet
            </UBadge>
          </template>
        </UPageHeader>

        <UPageBody class="docs-post-body">
          <PostContent :html="INTRO_HTML" />

          <section
            v-for="cat in CATEGORIES"
            :id="cat.id"
            :key="cat.id"
            class="cat-block"
          >
            <h2>{{ cat.name }}</h2>
            <p class="cat-blurb">{{ cat.blurb }}</p>

            <div class="cmd-cards">
              <article v-for="cmd in cat.commands" :key="cmd.name" class="cmd-card">
                <h3 class="cmd-name">{{ cmd.name }}</h3>
                <code class="cmd-syntax">{{ cmd.syntax }}</code>
                <p class="cmd-note">{{ cmd.note }}</p>
                <TurtleRunner :code="cmd.demo" :title="cmd.name" lang="en" />
              </article>
            </div>
          </section>

          <section class="cat-block">
            <h2 id="summary-table">Quick reference table</h2>
            <PostContent :html="TABLE_HTML" />
          </section>

          <section class="cat-block">
            <h2 id="faq">Frequently asked questions</h2>
            <dl class="faq">
              <template v-for="f in FAQ" :key="f.q">
                <dt>{{ f.q }}</dt>
                <dd>{{ f.a }}</dd>
              </template>
            </dl>
          </section>

          <section class="cat-block cta">
            <h2>More Python turtle guides</h2>
            <p>
              Looking for specific colours? Browse the
              <a href="/en/python-turtle-colors/">full turtle colour-name chart with RGB and hex codes</a>,
              then copy ready-made programs from the
              <a href="/en/python-turtle-code/">Python turtle code gallery</a>,
              or head back to the
              <a href="/">Python turtle tutorials home</a>.
            </p>
          </section>

          <div class="post-tags">
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">python</UBadge>
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">turtle</UBadge>
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">cheatsheet</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>

<script lang="ts">
// Static HTML blocks (kept out of the reactive setup to mirror sibling pages).
const INTRO_HTML = `
  <p>This is a one-page reference for the most common Python turtle commands. Every command below has a tiny <strong>▶ Run</strong> demo beside it: press the button and the turtle draws the result live in your browser — something a printed cheat sheet can never do.</p>
  <p>Sections are grouped the way you normally learn them: <strong>movement</strong>, <strong>pen control</strong>, <strong>colour &amp; fill</strong>, <strong>text &amp; dots</strong>, and <strong>speed</strong>. Edit any number in a demo and hit Run again to see how that value changes the drawing.</p>
`

const TABLE_HTML = `
  <div class="cheat-table-wrap">
  <table class="cheat-table">
    <thead><tr><th>Command</th><th>What it does</th><th>Example</th></tr></thead>
    <tbody>
      <tr><td><code>forward(n)</code> / fd</td><td>Move forward n pixels</td><td><code>t.forward(100)</code></td></tr>
      <tr><td><code>backward(n)</code> / bk</td><td>Move backward n pixels</td><td><code>t.backward(50)</code></td></tr>
      <tr><td><code>right(a)</code> / rt</td><td>Turn clockwise by a degrees</td><td><code>t.right(90)</code></td></tr>
      <tr><td><code>left(a)</code> / lt</td><td>Turn counter-clockwise by a degrees</td><td><code>t.left(90)</code></td></tr>
      <tr><td><code>goto(x, y)</code></td><td>Jump to an absolute point</td><td><code>t.goto(50, 50)</code></td></tr>
      <tr><td><code>setheading(a)</code></td><td>Face an absolute heading</td><td><code>t.setheading(90)</code></td></tr>
      <tr><td><code>home()</code></td><td>Return to (0, 0), heading east</td><td><code>t.home()</code></td></tr>
      <tr><td><code>circle(r)</code></td><td>Draw a circle of radius r</td><td><code>t.circle(80)</code></td></tr>
      <tr><td><code>penup()</code> / pu</td><td>Lift the pen (no drawing)</td><td><code>t.penup()</code></td></tr>
      <tr><td><code>pendown()</code> / pd</td><td>Lower the pen (draw)</td><td><code>t.pendown()</code></td></tr>
      <tr><td><code>pensize(w)</code></td><td>Set line thickness</td><td><code>t.pensize(5)</code></td></tr>
      <tr><td><code>pencolor(c)</code></td><td>Set the line colour</td><td><code>t.pencolor("red")</code></td></tr>
      <tr><td><code>fillcolor(c)</code></td><td>Set the fill colour</td><td><code>t.fillcolor("orange")</code></td></tr>
      <tr><td><code>color(c)</code></td><td>Set pen and fill colour</td><td><code>t.color("green")</code></td></tr>
      <tr><td><code>begin_fill()</code></td><td>Start filling a shape</td><td><code>t.begin_fill()</code></td></tr>
      <tr><td><code>end_fill()</code></td><td>Finish filling a shape</td><td><code>t.end_fill()</code></td></tr>
      <tr><td><code>dot(size, c)</code></td><td>Draw a filled dot</td><td><code>t.dot(20, "red")</code></td></tr>
      <tr><td><code>write(text)</code></td><td>Write text at the turtle</td><td><code>t.write("Hi")</code></td></tr>
      <tr><td><code>hideturtle()</code> / ht</td><td>Hide the turtle cursor</td><td><code>t.hideturtle()</code></td></tr>
      <tr><td><code>showturtle()</code> / st</td><td>Show the turtle cursor</td><td><code>t.showturtle()</code></td></tr>
      <tr><td><code>speed(n)</code></td><td>Set the drawing speed</td><td><code>t.speed(0)</code></td></tr>
    </tbody>
  </table>
  </div>
`
</script>

<style scoped>
.cat-block { margin: 0 0 3rem; }
.cat-block h2 { font-size: 1.45rem; margin: 0 0 1rem; color: #111827; }
.cat-blurb { color: #4b5563; margin: 0 0 1.5rem; }
.cmd-cards { display: flex; flex-direction: column; gap: 1.5rem; }
.cmd-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 1.1rem; box-shadow: 0 1px 3px rgba(15, 23, 42, .04); }
.cmd-name { font-size: 1.1rem; margin: 0 0 .35rem; color: #111827; }
.cmd-syntax { display: inline-block; background: #0f172a; color: #dbeafe; border-radius: 6px; padding: .2rem .5rem; font-size: .82rem; font-family: "SFMono-Regular", Consolas, monospace; margin: 0 0 .6rem; }
.cmd-note { font-size: .9rem; color: #4b5563; margin: 0 0 .6rem; }
.faq dt { font-weight: 700; margin: 1.1rem 0 .25rem; color: #111827; }
.faq dd { margin: 0 0 .5rem; color: #374151; }
.cta { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 1.5rem; }
.cta a { font-weight: 600; color: #1d4ed8; text-decoration: none; }
.cta a:hover { text-decoration: underline; }
.post-tags { display: flex; gap: .5rem; flex-wrap: wrap; margin-top: 1rem; }
:deep(.cheat-table-wrap) { overflow-x: auto; }
:deep(.cheat-table) { width: 100%; border-collapse: collapse; font-size: .9rem; }
:deep(.cheat-table th), :deep(.cheat-table td) { border: 1px solid #e5e7eb; padding: .5rem .7rem; text-align: left; vertical-align: top; }
:deep(.cheat-table thead th) { background: #f8fafc; color: #111827; }
:deep(.cheat-table code) { font-size: .82rem; }
</style>
