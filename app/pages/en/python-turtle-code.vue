<script setup lang="ts">
import site from '#content-data/site.json'

// ---------------------------------------------------------------------------
// English landing page: Python Turtle code to copy and paste.
// A crawlable gallery of short, self-contained, runnable turtle programs.
// Every code block is written statically into the template/script (no runtime
// fetch), so search engines see the full programs during SSR.
// ---------------------------------------------------------------------------
definePageMeta({ layout: false })

const siteUrl = site.url
const canonicalUrl = siteUrl + '/en/python-turtle-code/'
const ogImage = siteUrl + '/og-default.png'
const TITLE = 'Python Turtle Code to Copy and Paste — 16 Programs'
const DESC =
  'Copy and paste Python turtle code you can run instantly: squares, stars, spirals, flowers and more. 16 short, ready-to-run programs with one-click copy.'

type Program = {
  id: string
  title: string
  note: string
  code: string
}

type Category = {
  id: string
  name: string
  blurb: string
  programs: Program[]
}

// --- The full program gallery (data is rendered into the template for SEO) ---
const CATEGORIES: Category[] = [
  {
    id: 'shapes',
    name: 'Shapes',
    blurb: 'Start here: draw a single clean shape in a handful of lines. Each one teaches a loop and a turn angle.',
    programs: [
      {
        id: 'square',
        title: 'Square',
        note: 'Four equal sides, turning 90° after each one. The classic first turtle program.',
        code: `import turtle as t

for i in range(4):
    t.forward(100)
    t.right(90)`
      },
      {
        id: 'triangle',
        title: 'Equilateral triangle',
        note: 'Three equal sides. One full turn is 360°, so each corner turns 120°.',
        code: `import turtle as t

for i in range(3):
    t.forward(120)
    t.left(120)`
      },
      {
        id: 'pentagon',
        title: 'Pentagon',
        note: 'Five equal sides — divide 360° by 5 to get a 72° turn at every corner.',
        code: `import turtle as t

for i in range(5):
    t.forward(100)
    t.right(72)`
      },
      {
        id: 'hexagon',
        title: 'Hexagon',
        note: 'Six equal sides, turning 360° / 6 = 60° each time.',
        code: `import turtle as t

for i in range(6):
    t.forward(80)
    t.right(60)`
      },
      {
        id: 'star',
        title: 'Five-point star',
        note: 'Turn 144° after each line so the turtle jumps to a non-adjacent point and crosses over.',
        code: `import turtle as t

for i in range(5):
    t.forward(120)
    t.right(144)`
      },
      {
        id: 'circle',
        title: 'Circle',
        note: 'One call draws a full circle — the number is its radius in pixels.',
        code: `import turtle as t

t.circle(80)`
      }
    ]
  },
  {
    id: 'patterns',
    name: 'Patterns',
    blurb: 'Repeat a shape with growing numbers to build spirals, grids and rings.',
    programs: [
      {
        id: 'rainbow-spiral',
        title: 'Rainbow spiral',
        note: 'A growing line plus a small turn makes a spiral; stepping the color keeps it vivid.',
        code: `import turtle as t

t.speed(0)
t.pensize(2)
t.colormode(255)
for i in range(180):
    r = int(255 * (0.5 + 0.5 * ((i % 30) / 30)))
    g = int(255 * (0.5 + 0.5 * (((i + 10) % 30) / 30)))
    b = int(255 * (0.5 + 0.5 * (((i + 20) % 30) / 30)))
    t.pencolor(r, g, b)
    t.forward(i * 0.8)
    t.right(59)`
      },
      {
        id: 'nested-squares',
        title: 'Nested squares',
        note: 'A function draws one square; a smaller square is drawn inside it until the size runs out.',
        code: `import turtle as t

t.speed(0)
def square(size):
    for i in range(4):
        t.forward(size)
        t.right(90)

for size in range(200, 20, -20):
    square(size)`
      },
      {
        id: 'concentric-circles',
        title: 'Concentric circles',
        note: 'Draw circles of increasing radius from the same center to build a ring pattern.',
        code: `import turtle as t

t.speed(0)
for r in range(10, 160, 15):
    t.penup()
    t.goto(0, -r)
    t.pendown()
    t.circle(r)`
      },
      {
        id: 'checkerboard',
        title: 'Checkerboard',
        note: 'Fill alternating squares of a grid black and white to make a chessboard.',
        code: `import turtle as t

t.speed(0)
size = 40
for row in range(8):
    for col in range(8):
        t.penup()
        t.goto(col * size, row * size)
        t.pendown()
        color = 'black' if (row + col) % 2 == 0 else 'white'
        t.fillcolor(color)
        t.begin_fill()
        for i in range(4):
            t.forward(size)
            t.left(90)
        t.end_fill()`
      }
    ]
  },
  {
    id: 'art',
    name: 'Art',
    blurb: 'Prettier pieces built from arcs, rotation and symmetry — great to screenshot and share.',
    programs: [
      {
        id: 'flower',
        title: 'Flower',
        note: 'Half-circle arcs repeated with a small turn fan out into petals.',
        code: `import turtle as t

t.speed(0)
t.pencolor('hotpink')
for i in range(12):
    t.circle(60, 180)
    t.right(180 - 360 / 12)`
      },
      {
        id: 'heart',
        title: 'Heart',
        note: 'Two arcs and two angled lines trace a heart outline you can fill with color.',
        code: `import turtle as t

t.speed(0)
t.fillcolor('red')
t.pencolor('red')
t.begin_fill()
t.left(140)
t.forward(113)
for i in range(200):
    t.right(1)
    t.forward(1)
t.left(120)
for i in range(200):
    t.right(1)
    t.forward(1)
t.forward(112)
t.end_fill()`
      },
      {
        id: 'sunburst',
        title: 'Sunburst',
        note: 'Rotate the same long triangle around a point to radiate rays in every direction.',
        code: `import turtle as t

t.speed(0)
t.pencolor('orange')
for i in range(36):
    t.forward(150)
    t.backward(150)
    t.right(10)`
      },
      {
        id: 'mandala',
        title: 'Mandala',
        note: 'Layered concentric circles with a turn between each layer create a mandala.',
        code: `import turtle as t

t.speed(0)
t.colormode(255)
colors = [(255, 0, 0), (255, 165, 0), (255, 255, 0), (0, 200, 0), (0, 128, 255), (128, 0, 255)]
for i in range(36):
    t.pencolor(colors[i % len(colors)])
    t.circle(120)
    t.right(10)`
      }
    ]
  },
  {
    id: 'games',
    name: 'Games & animations',
    blurb: 'Pure-drawing pieces that look like games or motion — no keyboard or input() needed, so they run anywhere.',
    programs: [
      {
        id: 'bouncing-ball',
        title: 'Bouncing dots',
        note: 'A moving dot that bounces off the edges — an animation loop built only from drawing calls.',
        code: `import turtle as t

t.speed(0)
t.penup()
x = 0
y = 0
dx = 4
dy = 3
for step in range(200):
    x += dx
    y += dy
    if abs(x) > 200:
        dx = -dx
    if abs(y) > 150:
        dy = -dy
    t.goto(x, y)
    t.dot(14, 'crimson')`
      },
      {
        id: 'snake-grid',
        title: 'Snake grid',
        note: 'Walk a serpentine path across a grid of cells, like the body of a snake game.',
        code: `import turtle as t

t.speed(0)
size = 30
t.penup()
for row in range(6):
    y = row * size
    for col in range(6):
        x = col * size if row % 2 == 0 else (5 - col) * size
        t.goto(x, y)
        t.dot(18, 'seagreen')`
      }
    ]
  }
]

const totalPrograms = CATEGORIES.reduce((n, c) => n + c.programs.length, 0)

// --- Copy-to-clipboard: handles the shared data-copy-code markup -----------
// These standalone pages do not mount PostContent.vue, so wire the buttons up
// here. The markup still matches the site-wide nuxt-code-panel structure.
const copiedId = ref('')
function copyProgram(id: string, code: string) {
  if (import.meta.client && navigator?.clipboard) {
    navigator.clipboard.writeText(code).then(() => {
      copiedId.value = id
      setTimeout(() => { if (copiedId.value === id) copiedId.value = '' }, 1400)
    }).catch(() => {})
  } else if (import.meta.client) {
    copiedId.value = id
    setTimeout(() => { if (copiedId.value === id) copiedId.value = '' }, 1400)
  }
}

// --- FAQ (feeds FAQPage schema) --------------------------------------------
const FAQ = [
  {
    q: 'How do I copy and paste Python turtle code?',
    a: 'Click the Copy button on any card, then paste it into your own .py file or editor and run it with python. Every program on this page is complete: it imports turtle and draws its shape on its own, so nothing else needs to be added.'
  },
  {
    q: 'Can I run this turtle code online without installing anything?',
    a: 'Yes. Each card has a live runner below the code. Press the Run button and the drawing appears right in your browser. You can even edit the numbers in the editor and run again to see how the shape changes.'
  },
  {
    q: 'Why does my copied turtle code open a window and then close?',
    a: 'If you run a turtle program from a script and the window flashes and disappears, the program finished and exited. On this page the runner keeps drawing for you; in your own environment you can add turtle.done() or turtle.exitonclick() at the very end to keep the window open.'
  },
  {
    q: 'What is the simplest Python turtle code to copy?',
    a: 'The shortest useful program is two lines: import turtle as t, then t.circle(80) to draw a circle. The square program is the classic first lesson — four sides with a 90-degree turn after each.'
  },
  {
    q: 'Do these programs need any extra libraries?',
    a: 'No. Every program uses only the built-in turtle module. Nothing is installed with pip — copy the code and run it in any standard Python 3 install.'
  },
  {
    q: 'How do I change the size or color of the drawing?',
    a: 'Change the number inside forward() or circle() to resize a shape, and use pencolor() or fillcolor() to change colors. Most cards mention which value to tweak so you can experiment right away.'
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

// ItemList of every program, shared by CollectionPage and HowTo JSON-LD.
const itemListElement = CATEGORIES.flatMap((c, ci) =>
  c.programs.map((p, pi) => ({
    '@type': 'ListItem',
    position: ci * 100 + pi + 1,
    name: p.title,
    url: canonicalUrl + '#' + p.id
  }))
)

useHead({
  htmlAttrs: { lang: 'en' },
  link: [
    { rel: 'canonical', href: canonicalUrl },
    { rel: 'alternate', hreflang: 'en', href: canonicalUrl }
  ],
  script: [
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
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to copy and run Python turtle code',
        description: 'Copy a ready-made Python turtle program and run it in your browser or your own Python environment.',
        totalTime: 'PT2M',
        estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
        tool: [{ '@type': 'HowToTool', name: 'A web browser or Python 3 with the turtle module' }],
        step: [
          { '@type': 'HowToStep', name: 'Pick a program', text: 'Choose a card such as the square, spiral or flower that draws the shape you want.', position: 1 },
          { '@type': 'HowToStep', name: 'Click Copy', text: 'Press the Copy button on the card to copy the full program to your clipboard.', position: 2 },
          { '@type': 'HowToStep', name: 'Paste it', text: 'Paste the code into a new .py file, an editor, or the runner editor on this page.', position: 3 },
          { '@type': 'HowToStep', name: 'Run it', text: 'Run the program with python yourfile.py, or press Run in the built-in runner to see the drawing in your browser.', position: 4 },
          { '@type': 'HowToStep', name: 'Tweak and learn', text: 'Change the numbers and colors, then run again to see how each value affects the shape.', position: 5 }
        ]
      })
    },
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
          name: 'Python turtle programs to copy and paste',
          numberOfItems: itemListElement.length,
          itemListElement
        }
      })
    }
  ]
})
</script>

<template>
  <div class="en-code-page">
    <section class="hero">
      <p class="eyebrow">Python turtle · code gallery</p>
      <h1>Python Turtle Code to Copy and Paste</h1>
      <p class="lead">
        A gallery of short, ready-to-run Python turtle programs grouped by what they draw.
        Click <strong>Copy</strong> to grab the code, or hit <strong>Run</strong> below any card
        to watch it draw right in your browser — no install needed.
      </p>
      <p class="meta">{{ totalPrograms }} programs · 4 categories · every program runs as-is</p>
    </section>

    <section
      v-for="cat in CATEGORIES"
      :key="cat.id"
      :id="cat.id"
      class="block category"
    >
      <div class="category-head">
        <h2>{{ cat.name }}</h2>
        <p class="category-blurb">{{ cat.blurb }}</p>
      </div>

      <div class="cards">
        <article v-for="p in cat.programs" :id="p.id" :key="p.id" class="card">
          <h3 class="card-title">{{ p.title }}</h3>
          <p class="card-note">{{ p.note }}</p>

          <div class="nuxt-code-panel" data-code-panel>
            <div class="nuxt-code-toolbar">
              <span>Python</span>
              <button type="button" data-copy-code @click="copyProgram(p.id, p.code)">
                {{ copiedId === p.id ? 'Copied!' : 'Copy' }}
              </button>
            </div>
            <pre><code>{{ p.code }}</code></pre>
          </div>

          <TurtleRunner :code="p.code" :title="p.title" lang="en" />
        </article>
      </div>
    </section>

    <section class="block">
      <h2>Frequently asked questions</h2>
      <dl class="faq">
        <template v-for="f in FAQ" :key="f.q">
          <dt>{{ f.q }}</dt>
          <dd>{{ f.a }}</dd>
        </template>
      </dl>
    </section>

    <section class="block cta">
      <h2>More Python turtle tutorials</h2>
      <p>
        Want to know which color names turtle understands? Start with the
        <a href="/en/python-turtle-colors/">full color-name chart with RGB &amp; hex codes</a>,
        keep the <a href="/en/python-turtle-cheatsheet/">command cheat sheet with live demos</a> open,
        or turn your own picture into code with the
        <a href="/en/python-turtle-image-to-code/">image-to-turtle converter</a>,
        then browse the complete library of
        <a href="/">Python turtle tutorials</a> — every example runs in your browser.
      </p>
    </section>
  </div>
</template>

<style scoped>
.en-code-page { max-width: 1080px; margin: 0 auto; padding: 2.5rem 1.25rem 4rem; color: #1f2933; line-height: 1.65; }
.hero { margin-bottom: 2.5rem; }
.eyebrow { text-transform: uppercase; letter-spacing: .08em; font-size: .78rem; font-weight: 700; color: #6b7280; margin: 0 0 .5rem; }
h1 { font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.2; margin: 0 0 1rem; color: #111827; }
.lead { font-size: 1.08rem; color: #374151; margin: 0 0 .75rem; }
.meta { font-size: .9rem; color: #6b7280; margin: 0; }
.block { margin: 0 0 3rem; }
h2 { font-size: 1.45rem; margin: 0 0 1rem; color: #111827; }
.category-head { margin: 0 0 1.5rem; }
.category-blurb { color: #4b5563; margin: .25rem 0 0; }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
.card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 1.1rem; box-shadow: 0 1px 3px rgba(15, 23, 42, .04); }
.card-title { font-size: 1.1rem; margin: 0 0 .35rem; color: #111827; }
.card-note { font-size: .9rem; color: #4b5563; margin: 0 0 .9rem; }
.faq dt { font-weight: 700; margin: 1.1rem 0 .25rem; color: #111827; }
.faq dd { margin: 0 0 .5rem; color: #374151; }
.cta { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 1.5rem; }
.cta a { font-weight: 600; color: #1d4ed8; text-decoration: none; }
.cta a:hover { text-decoration: underline; }
@media (max-width: 560px) {
  .cards { grid-template-columns: 1fr; }
}
</style>
