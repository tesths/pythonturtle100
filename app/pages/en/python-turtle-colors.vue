<script setup lang="ts">
import site from '#content-data/site.json'

// ---------------------------------------------------------------------------
// English landing page: Python Turtle color-name cheat sheet.
// Self-contained static data (crawlable, no runtime fetch). Generated from the
// authoritative Tcl/Tk color table (https://www.tcl-lang.org/man/tcl8.6/TkCmd/colors.htm).
// All 151 base color names recognized by Python's turtle module (Tk backend).
// ---------------------------------------------------------------------------
definePageMeta({ layout: false })

type TurtleColor = { name: string; hex: string; r: number; g: number; b: number }
const COLORS: TurtleColor[] = [{"name":"maroon","hex":"#800000","r":128,"g":0,"b":0},{"name":"DarkRed","hex":"#8b0000","r":139,"g":0,"b":0},{"name":"brown","hex":"#a52a2a","r":165,"g":42,"b":42},{"name":"firebrick","hex":"#b22222","r":178,"g":34,"b":34},{"name":"red","hex":"#ff0000","r":255,"g":0,"b":0},{"name":"IndianRed","hex":"#cd5c5c","r":205,"g":92,"b":92},{"name":"RosyBrown","hex":"#bc8f8f","r":188,"g":143,"b":143},{"name":"LightCoral","hex":"#f08080","r":240,"g":128,"b":128},{"name":"snow","hex":"#fffafa","r":255,"g":250,"b":250},{"name":"MistyRose","hex":"#ffe4e1","r":255,"g":228,"b":225},{"name":"salmon","hex":"#fa8072","r":250,"g":128,"b":114},{"name":"tomato","hex":"#ff6347","r":255,"g":99,"b":71},{"name":"DarkSalmon","hex":"#e9967a","r":233,"g":150,"b":122},{"name":"coral","hex":"#ff7f50","r":255,"g":127,"b":80},{"name":"OrangeRed","hex":"#ff4500","r":255,"g":69,"b":0},{"name":"LightSalmon","hex":"#ffa07a","r":255,"g":160,"b":122},{"name":"sienna","hex":"#a0522d","r":160,"g":82,"b":45},{"name":"seashell","hex":"#fff5ee","r":255,"g":245,"b":238},{"name":"SaddleBrown","hex":"#8b4513","r":139,"g":69,"b":19},{"name":"chocolate","hex":"#d2691e","r":210,"g":105,"b":30},{"name":"SandyBrown","hex":"#f4a460","r":244,"g":164,"b":96},{"name":"PeachPuff","hex":"#ffdab9","r":255,"g":218,"b":185},{"name":"peru","hex":"#cd853f","r":205,"g":133,"b":63},{"name":"linen","hex":"#faf0e6","r":250,"g":240,"b":230},{"name":"bisque","hex":"#ffe4c4","r":255,"g":228,"b":196},{"name":"DarkOrange","hex":"#ff8c00","r":255,"g":140,"b":0},{"name":"burlywood","hex":"#deb887","r":222,"g":184,"b":135},{"name":"AntiqueWhite","hex":"#faebd7","r":250,"g":235,"b":215},{"name":"tan","hex":"#d2b48c","r":210,"g":180,"b":140},{"name":"NavajoWhite","hex":"#ffdead","r":255,"g":222,"b":173},{"name":"BlanchedAlmond","hex":"#ffebcd","r":255,"g":235,"b":205},{"name":"PapayaWhip","hex":"#ffefd5","r":255,"g":239,"b":213},{"name":"moccasin","hex":"#ffe4b5","r":255,"g":228,"b":181},{"name":"orange","hex":"#ffa500","r":255,"g":165,"b":0},{"name":"wheat","hex":"#f5deb3","r":245,"g":222,"b":179},{"name":"OldLace","hex":"#fdf5e6","r":253,"g":245,"b":230},{"name":"FloralWhite","hex":"#fffaf0","r":255,"g":250,"b":240},{"name":"DarkGoldenrod","hex":"#b8860b","r":184,"g":134,"b":11},{"name":"goldenrod","hex":"#daa520","r":218,"g":165,"b":32},{"name":"cornsilk","hex":"#fff8dc","r":255,"g":248,"b":220},{"name":"LightGoldenrod","hex":"#eedd82","r":238,"g":221,"b":130},{"name":"gold","hex":"#ffd700","r":255,"g":215,"b":0},{"name":"LemonChiffon","hex":"#fffacd","r":255,"g":250,"b":205},{"name":"khaki","hex":"#f0e68c","r":240,"g":230,"b":140},{"name":"PaleGoldenrod","hex":"#eee8aa","r":238,"g":232,"b":170},{"name":"DarkKhaki","hex":"#bdb76b","r":189,"g":183,"b":107},{"name":"olive","hex":"#808000","r":128,"g":128,"b":0},{"name":"yellow","hex":"#ffff00","r":255,"g":255,"b":0},{"name":"LightGoldenrodYellow","hex":"#fafad2","r":250,"g":250,"b":210},{"name":"beige","hex":"#f5f5dc","r":245,"g":245,"b":220},{"name":"LightYellow","hex":"#ffffe0","r":255,"g":255,"b":224},{"name":"ivory","hex":"#fffff0","r":255,"g":255,"b":240},{"name":"OliveDrab","hex":"#6b8e23","r":107,"g":142,"b":35},{"name":"YellowGreen","hex":"#9acd32","r":154,"g":205,"b":50},{"name":"DarkOliveGreen","hex":"#556b2f","r":85,"g":107,"b":47},{"name":"GreenYellow","hex":"#adff2f","r":173,"g":255,"b":47},{"name":"chartreuse","hex":"#7fff00","r":127,"g":255,"b":0},{"name":"LawnGreen","hex":"#7cfc00","r":124,"g":252,"b":0},{"name":"DarkGreen","hex":"#006400","r":0,"g":100,"b":0},{"name":"green","hex":"#008000","r":0,"g":128,"b":0},{"name":"ForestGreen","hex":"#228b22","r":34,"g":139,"b":34},{"name":"lime","hex":"#00ff00","r":0,"g":255,"b":0},{"name":"LimeGreen","hex":"#32cd32","r":50,"g":205,"b":50},{"name":"DarkSeaGreen","hex":"#8fbc8f","r":143,"g":188,"b":143},{"name":"LightGreen","hex":"#90ee90","r":144,"g":238,"b":144},{"name":"PaleGreen","hex":"#98fb98","r":152,"g":251,"b":152},{"name":"honeydew","hex":"#f0fff0","r":240,"g":255,"b":240},{"name":"SeaGreen","hex":"#2e8b57","r":46,"g":139,"b":87},{"name":"MediumSeaGreen","hex":"#3cb371","r":60,"g":179,"b":113},{"name":"SpringGreen","hex":"#00ff7f","r":0,"g":255,"b":127},{"name":"MintCream","hex":"#f5fffa","r":245,"g":255,"b":250},{"name":"MediumSpringGreen","hex":"#00fa9a","r":0,"g":250,"b":154},{"name":"MediumAquamarine","hex":"#66cdaa","r":102,"g":205,"b":170},{"name":"aquamarine","hex":"#7fffd4","r":127,"g":255,"b":212},{"name":"turquoise","hex":"#40e0d0","r":64,"g":224,"b":208},{"name":"LightSeaGreen","hex":"#20b2aa","r":32,"g":178,"b":170},{"name":"MediumTurquoise","hex":"#48d1cc","r":72,"g":209,"b":204},{"name":"DarkSlateGray","hex":"#2f4f4f","r":47,"g":79,"b":79},{"name":"DarkSlateGrey","hex":"#2f4f4f","r":47,"g":79,"b":79},{"name":"teal","hex":"#008080","r":0,"g":128,"b":128},{"name":"DarkCyan","hex":"#008b8b","r":0,"g":139,"b":139},{"name":"aqua","hex":"#00ffff","r":0,"g":255,"b":255},{"name":"cyan","hex":"#00ffff","r":0,"g":255,"b":255},{"name":"PaleTurquoise","hex":"#afeeee","r":175,"g":238,"b":238},{"name":"LightCyan","hex":"#e0ffff","r":224,"g":255,"b":255},{"name":"azure","hex":"#f0ffff","r":240,"g":255,"b":255},{"name":"DarkTurquoise","hex":"#00ced1","r":0,"g":206,"b":209},{"name":"CadetBlue","hex":"#5f9ea0","r":95,"g":158,"b":160},{"name":"PowderBlue","hex":"#b0e0e6","r":176,"g":224,"b":230},{"name":"LightBlue","hex":"#add8e6","r":173,"g":216,"b":230},{"name":"DeepSkyBlue","hex":"#00bfff","r":0,"g":191,"b":255},{"name":"SkyBlue","hex":"#87ceeb","r":135,"g":206,"b":235},{"name":"LightSkyBlue","hex":"#87cefa","r":135,"g":206,"b":250},{"name":"SteelBlue","hex":"#4682b4","r":70,"g":130,"b":180},{"name":"AliceBlue","hex":"#f0f8ff","r":240,"g":248,"b":255},{"name":"DodgerBlue","hex":"#1e90ff","r":30,"g":144,"b":255},{"name":"SlateGray","hex":"#708090","r":112,"g":128,"b":144},{"name":"SlateGrey","hex":"#708090","r":112,"g":128,"b":144},{"name":"LightSlateGray","hex":"#778899","r":119,"g":136,"b":153},{"name":"LightSlateGrey","hex":"#778899","r":119,"g":136,"b":153},{"name":"LightSteelBlue","hex":"#b0c4de","r":176,"g":196,"b":222},{"name":"CornflowerBlue","hex":"#6495ed","r":100,"g":149,"b":237},{"name":"RoyalBlue","hex":"#4169e1","r":65,"g":105,"b":225},{"name":"navy","hex":"#000080","r":0,"g":0,"b":128},{"name":"NavyBlue","hex":"#000080","r":0,"g":0,"b":128},{"name":"MidnightBlue","hex":"#191970","r":25,"g":25,"b":112},{"name":"DarkBlue","hex":"#00008b","r":0,"g":0,"b":139},{"name":"MediumBlue","hex":"#0000cd","r":0,"g":0,"b":205},{"name":"blue","hex":"#0000ff","r":0,"g":0,"b":255},{"name":"lavender","hex":"#e6e6fa","r":230,"g":230,"b":250},{"name":"GhostWhite","hex":"#f8f8ff","r":248,"g":248,"b":255},{"name":"SlateBlue","hex":"#6a5acd","r":106,"g":90,"b":205},{"name":"LightSlateBlue","hex":"#8470ff","r":132,"g":112,"b":255},{"name":"DarkSlateBlue","hex":"#483d8b","r":72,"g":61,"b":139},{"name":"MediumSlateBlue","hex":"#7b68ee","r":123,"g":104,"b":238},{"name":"MediumPurple","hex":"#9370db","r":147,"g":112,"b":219},{"name":"BlueViolet","hex":"#8a2be2","r":138,"g":43,"b":226},{"name":"indigo","hex":"#4b0082","r":75,"g":0,"b":130},{"name":"DarkOrchid","hex":"#9932cc","r":153,"g":50,"b":204},{"name":"DarkViolet","hex":"#9400d3","r":148,"g":0,"b":211},{"name":"MediumOrchid","hex":"#ba55d3","r":186,"g":85,"b":211},{"name":"purple","hex":"#800080","r":128,"g":0,"b":128},{"name":"DarkMagenta","hex":"#8b008b","r":139,"g":0,"b":139},{"name":"fuchsia","hex":"#ff00ff","r":255,"g":0,"b":255},{"name":"magenta","hex":"#ff00ff","r":255,"g":0,"b":255},{"name":"violet","hex":"#ee82ee","r":238,"g":130,"b":238},{"name":"plum","hex":"#dda0dd","r":221,"g":160,"b":221},{"name":"thistle","hex":"#d8bfd8","r":216,"g":191,"b":216},{"name":"orchid","hex":"#da70d6","r":218,"g":112,"b":214},{"name":"VioletRed","hex":"#d02090","r":208,"g":32,"b":144},{"name":"MediumVioletRed","hex":"#c71585","r":199,"g":21,"b":133},{"name":"DeepPink","hex":"#ff1493","r":255,"g":20,"b":147},{"name":"HotPink","hex":"#ff69b4","r":255,"g":105,"b":180},{"name":"LavenderBlush","hex":"#fff0f5","r":255,"g":240,"b":245},{"name":"PaleVioletRed","hex":"#db7093","r":219,"g":112,"b":147},{"name":"crimson","hex":"#dc143c","r":220,"g":20,"b":60},{"name":"pink","hex":"#ffc0cb","r":255,"g":192,"b":203},{"name":"LightPink","hex":"#ffb6c1","r":255,"g":182,"b":193},{"name":"black","hex":"#000000","r":0,"g":0,"b":0},{"name":"DimGray","hex":"#696969","r":105,"g":105,"b":105},{"name":"DimGrey","hex":"#696969","r":105,"g":105,"b":105},{"name":"gray","hex":"#808080","r":128,"g":128,"b":128},{"name":"grey","hex":"#808080","r":128,"g":128,"b":128},{"name":"DarkGray","hex":"#a9a9a9","r":169,"g":169,"b":169},{"name":"DarkGrey","hex":"#a9a9a9","r":169,"g":169,"b":169},{"name":"silver","hex":"#c0c0c0","r":192,"g":192,"b":192},{"name":"LightGray","hex":"#d3d3d3","r":211,"g":211,"b":211},{"name":"LightGrey","hex":"#d3d3d3","r":211,"g":211,"b":211},{"name":"gainsboro","hex":"#dcdcdc","r":220,"g":220,"b":220},{"name":"WhiteSmoke","hex":"#f5f5f5","r":245,"g":245,"b":245},{"name":"white","hex":"#ffffff","r":255,"g":255,"b":255}]

const count = COLORS.length
const siteUrl = site.url
const canonicalUrl = siteUrl + '/en/python-turtle-colors/'
const ogImage = siteUrl + '/og-default.png'
const TITLE = 'Python Turtle Colors: Full List with RGB & Hex Codes'
const DESC = 'Complete 151-color reference for Python turtle: every color name with its RGB value, hex code, and copy-paste code. Includes colormode() guide, random & rainbow color examples, and the names that silently fail.'

// --- reactive UI state -----------------------------------------------------
const query = ref('')
const copied = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return COLORS
  return COLORS.filter(c => c.name.toLowerCase().includes(q) || c.hex.toLowerCase().includes(q))
})

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    if (!text.startsWith('#')) trackTurtleEvent('code_copy', { example: 'color-snippet' })
    copied.value = text
    setTimeout(() => { if (copied.value === text) copied.value = '' }, 1200)
  } catch (e) {
    copied.value = ''
  }
}
function codeFor(c: TurtleColor) { return 'turtle.pencolor("' + c.name + '")' }

// --- snippet code blocks (also shown to crawlers) --------------------------
const SNIPPETS = [
  {
    id: 'three-ways',
    title: 'The three ways to set a color',
    note: 'Turtle accepts a color three ways: by name, by hex string, or by an RGB tuple. For RGB tuples you must first switch colormode() to 255 (the default is 0-1 scale).',
    code: `import turtle

turtle.pencolor("tomato")          # 1) by name
turtle.pencolor("#1e90ff")          # 2) by hex string
turtle.colormode(255)               #    switch to 0-255 range first
turtle.pencolor((46, 139, 87))      # 3) by RGB tuple`
  },
  {
    id: 'random',
    title: 'Random color',
    note: 'Pick a random name from the full list, or a random RGB tuple.',
    code: `import turtle, random

COLORS = ["red", "orange", "gold", "green", "blue", "purple", "pink"]
turtle.pencolor(random.choice(COLORS))

# random RGB (0-255)
turtle.colormode(255)
turtle.pencolor((random.randint(0,255), random.randint(0,255), random.randint(0,255)))`
  },
  {
    id: 'rainbow',
    title: 'Rainbow colors (hue loop)',
    note: 'Sweep the hue with colorsys to draw a smooth rainbow.',
    code: `import turtle, colorsys

turtle.colormode(255)
for i in range(360):
    r, g, b = colorsys.hsv_to_rgb(i / 360, 1.0, 1.0)
    turtle.pencolor(int(r*255), int(g*255), int(b*255))
    turtle.forward(2)
    turtle.right(1)`
  },
  {
    id: 'gradient',
    title: 'Linear gradient between two colors',
    note: 'Interpolate from color A to color B for a gradient line or spiral.',
    code: `import turtle

turtle.colormode(255)
start, end = (255, 0, 0), (0, 0, 255)   # red -> blue
steps = 50
for i in range(steps):
    t = i / (steps - 1)
    r = int(start[0] + (end[0]-start[0]) * t)
    g = int(start[1] + (end[1]-start[1]) * t)
    b = int(start[2] + (end[2]-start[2]) * t)
    turtle.pencolor((r, g, b))
    turtle.forward(4)
    turtle.right(5)`
  }
]

const threeWays = SNIPPETS[0]!
const restSnippets = SNIPPETS.slice(1)

const FAQ = [
  {
    q: 'How many color names does Python turtle support?',
    a: 'Python turtle uses Tk color names. This page lists the 151 standard base names you can pass to pencolor(), fillcolor() or color(), each with its RGB value and hex code. Tk additionally defines numbered shades of many colors (for example SteelBlue1 through SteelBlue4) and gray0 through gray100, giving 700+ valid strings in total.'
  },
  {
    q: 'What is the default colormode in turtle, and why do RGB tuples fail?',
    a: 'By default turtle uses colormode() = 1.0, so each channel must be a float between 0.0 and 1.0 and a tuple like (255, 0, 0) will be rejected or clipped. Call turtle.colormode(255) first if you want to use 0-255 integer RGB values.'
  },
  {
    q: 'Why does "rebeccapurple" not work in turtle?',
    a: 'rebeccapurple is a CSS Color Level 4 name that Tk does not recognize, so turtle raises an error for it. Use its hex code "#663399" instead.'
  },
  {
    q: 'Are turtle color names case-sensitive?',
    a: 'No. Names are case-insensitive and spaces are ignored, so "SteelBlue", "steelblue" and "steel blue" are all the same color.'
  }
]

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
        name: 'How to set a color in Python turtle',
        description: 'Set pen and fill colors in Python turtle by name, hex code, or RGB tuple.',
        totalTime: 'PT2M',
        estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
        tool: [{ '@type': 'HowToTool', name: 'Python 3 with the turtle module' }],
        step: [
          { '@type': 'HowToStep', name: 'Import turtle', text: 'import turtle', position: 1 },
          { '@type': 'HowToStep', name: 'Set a color by name', text: 'turtle.pencolor("tomato")', position: 2 },
          { '@type': 'HowToStep', name: 'Or switch to 255 scale for RGB', text: 'turtle.colormode(255); turtle.pencolor((46, 139, 87))', position: 3 },
          { '@type': 'HowToStep', name: 'Or use a hex code', text: 'turtle.pencolor("#1e90ff")', position: 4 }
        ]
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Dataset',
        name: 'Python Turtle color names with RGB and hex',
        description: 'A table of the 151 base Tk color names recognized by Python turtle, with RGB values and hex codes.',
        url: canonicalUrl,
        license: 'https://creativecommons.org/publicdomain/zero/1.0/',
        isAccessibleForFree: true,
        creator: { '@type': 'Organization', name: site.title, url: siteUrl }
      })
    }
  ]
})
</script>

<template>
  <div class="en-color-page">
    <section class="hero">
      <p class="eyebrow">Python turtle · color reference</p>
      <h1>Python Turtle Colors: Full List with RGB &amp; Hex Codes</h1>
      <p class="lead">
        Every color name Python turtle understands, with its RGB value, hex code,
        and copy-paste <code>pencolor()</code> code. Search, click any swatch to copy its hex,
        and grab ready-made snippets for random, rainbow and gradient colors.
      </p>
      <p class="meta">{{ count }} colors · Tk / turtle color names · colormode&nbsp;guide included</p>
    </section>

    <section class="block">
      <h2>The three ways to set a color</h2>
      <p>
        Turtle accepts a color <strong>by name</strong> (<code>"tomato"</code>),
        <strong>by hex string</strong> (<code>"#1e90ff"</code>), or
        <strong>by an RGB tuple</strong> (<code>(46, 139, 87)</code>).
        For RGB tuples you must call <code>turtle.colormode(255)</code> first —
        the default is a 0&ndash;1 scale, which is the single most common gotcha.
      </p>
      <div class="snippet">
        <div class="snippet-head"><span>Python</span><button class="copy-btn" @click="copy(threeWays.code)">{{ copied === threeWays.code ? 'Copied!' : 'Copy' }}</button></div>
        <pre><code>{{ threeWays.code }}</code></pre>
      </div>
    </section>

    <section class="block">
      <h2>All {{ count }} turtle color names</h2>
      <div class="searchbar">
        <input v-model="query" type="search" placeholder="Search color name or hex (e.g. tomato, #1e90ff)" aria-label="Search colors" />
        <span class="hint">{{ filtered.length }} shown</span>
      </div>

      <div class="grid" role="list">
        <button
          v-for="c in filtered"
          :key="c.name"
          class="swatch"
          role="listitem"
          :title="'Copy ' + c.hex"
          @click="copy(c.hex)"
        >
          <span class="chip" :style="{ background: c.hex }"></span>
          <span class="swatch-body">
            <span class="cname">{{ c.name }}</span>
            <span class="cvals">{{ c.hex }} · rgb({{ c.r }}, {{ c.g }}, {{ c.b }})</span>
          </span>
          <span class="copied-flag" v-if="copied === c.hex">✓</span>
        </button>
      </div>
      <p v-if="!filtered.length" class="empty">No color matches “{{ query }}”.</p>
      <p class="table-note">
        Tip: turtle also accepts numbered shades such as <code>SteelBlue1</code>&ndash;<code>SteelBlue4</code>
        and <code>gray0</code>&ndash;<code>gray100</code>, plus lower-case and space-separated spellings.
      </p>
    </section>

    <section class="block">
      <h2>Copy-paste color snippets</h2>
      <p>
        The full list above as a Python list, plus the most-asked patterns: random color,
        a smooth rainbow, and a two-color gradient.
      </p>

      <div class="snippet">
        <div class="snippet-head"><span>The full list as a Python list</span><button class="copy-btn" @click="copy('COLORS = ' + JSON.stringify(COLORS.map(c=>c.name)))">{{ copied.startsWith('COLORS =') ? 'Copied!' : 'Copy' }}</button></div>
        <pre><code>COLORS = {{ JSON.stringify(COLORS.map(c=>c.name)) }}</code></pre>
      </div>

      <div v-for="s in restSnippets" :key="s.id" class="snippet">
        <div class="snippet-head"><span>{{ s.title }}</span><button class="copy-btn" @click="copy(s.code)">{{ copied === s.code ? 'Copied!' : 'Copy' }}</button></div>
        <p class="snippet-note">{{ s.note }}</p>
        <pre><code>{{ s.code }}</code></pre>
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
      <h2>Want to draw with these colors?</h2>
      <p>
        Browse 100+ Python turtle drawing tutorials with complete, runnable code —
        every example runs right in your browser, no install needed.
      </p>
      <a class="cta-link" href="/en/python-turtle-code/">Browse the ready-to-run code gallery →</a>
      <a class="cta-link" href="/en/python-turtle-cheatsheet/">Keep the command cheat sheet with live demos →</a>
      <a class="cta-link" href="/en/python-turtle-image-to-code/">Convert an image to turtle code →</a>
      <a class="cta-link" href="/">Explore Python turtle tutorials →</a>
    </section>
  </div>
</template>

<style scoped>
.en-color-page { max-width: 1080px; margin: 0 auto; padding: 2.5rem 1.25rem 4rem; color: #1f2933; line-height: 1.65; }
.hero { margin-bottom: 2.5rem; }
.eyebrow { text-transform: uppercase; letter-spacing: .08em; font-size: .78rem; font-weight: 700; color: #6b7280; margin: 0 0 .5rem; }
h1 { font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.2; margin: 0 0 1rem; color: #111827; }
.lead { font-size: 1.08rem; color: #374151; margin: 0 0 .75rem; }
.meta { font-size: .9rem; color: #6b7280; margin: 0; }
.block { margin: 0 0 3rem; }
h2 { font-size: 1.45rem; margin: 0 0 1rem; color: #111827; }
code { background: #f3f4f6; padding: .1em .35em; border-radius: 4px; font-size: .9em; }
.searchbar { display: flex; align-items: center; gap: .75rem; margin: 0 0 1.25rem; flex-wrap: wrap; }
.searchbar input { flex: 1 1 260px; padding: .65rem .9rem; border: 1px solid #d1d5db; border-radius: 8px; font-size: 1rem; }
.searchbar input:focus { outline: 2px solid #2563eb; border-color: transparent; }
.hint { font-size: .85rem; color: #6b7280; white-space: nowrap; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: .6rem; }
.swatch { display: flex; align-items: center; gap: .65rem; padding: .5rem .6rem; border: 1px solid #e5e7eb; border-radius: 8px; background: #fff; cursor: pointer; text-align: left; position: relative; font: inherit; }
.swatch:hover { border-color: #2563eb; box-shadow: 0 1px 4px rgba(37,99,235,.15); }
.chip { width: 34px; height: 34px; border-radius: 6px; border: 1px solid rgba(0,0,0,.1); flex: 0 0 auto; }
.swatch-body { display: flex; flex-direction: column; min-width: 0; }
.cname { font-weight: 600; font-size: .92rem; color: #111827; overflow: hidden; text-overflow: ellipsis; }
.cvals { font-size: .74rem; color: #6b7280; font-variant-numeric: tabular-nums; }
.copied-flag { position: absolute; top: 4px; right: 6px; color: #16a34a; font-weight: 700; font-size: .8rem; }
.empty { color: #6b7280; padding: 1rem 0; }
.table-note { font-size: .85rem; color: #6b7280; margin: 1rem 0 0; }
.snippet { border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden; margin: 0 0 1.1rem; background: #0f172a; }
.snippet-head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .5rem .9rem; background: #1e293b; color: #cbd5e1; font-size: .85rem; }
.copy-btn { background: #2563eb; color: #fff; border: 0; border-radius: 6px; padding: .25rem .7rem; font-size: .8rem; cursor: pointer; }
.copy-btn:hover { background: #1d4ed8; }
.snippet-note { color: #94a3b8; font-size: .82rem; margin: 0; padding: .6rem .9rem 0; }
.snippet pre { margin: 0; padding: .9rem; overflow-x: auto; }
.snippet pre code { background: none; color: #e2e8f0; padding: 0; font-size: .85rem; line-height: 1.55; white-space: pre; }
.faq dt { font-weight: 700; margin: 1.1rem 0 .25rem; color: #111827; }
.faq dd { margin: 0 0 .5rem; color: #374151; }
.cta { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 1.5rem; }
.cta-link { display: inline-block; margin-top: .5rem; font-weight: 600; color: #1d4ed8; text-decoration: none; }
.cta-link:hover { text-decoration: underline; }
</style>
