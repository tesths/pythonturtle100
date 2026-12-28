<script setup lang="ts">
import site from '#content-data/site.json'

// ---------------------------------------------------------------------------
// English tool page: Image -> Python Turtle Code.
// The converter runs 100% in the browser (canvas sampling -> dot-mode turtle
// code). Every block of static explanation is rendered during SSR so search
// engines still see real copy; only the file/canvas tool widgets are client-
// only (guarded with onMounted + <ClientOnly>).
// ---------------------------------------------------------------------------
definePageMeta({ layout: false })

const siteUrl = site.url
const canonicalUrl = siteUrl + '/en/python-turtle-image-to-code/'
const ogImage = siteUrl + '/og-default.png'
const TITLE = 'Image to Python Turtle Code Converter (Online)'
const DESC =
  'Upload any image and convert it into runnable Python turtle code in your browser. Pick a quality level, copy the code, then Run it live — free, no install.'

type Faq = { q: string; a: string }

const FAQ: Faq[] = [
  {
    q: 'How does this image to Python turtle converter work?',
    a: 'Your image is drawn onto a small hidden canvas and down-sampled to a low grid. Each sampled pixel becomes one turtle <code>dot()</code> at a mapped coordinate with its RGB colour, so the finished program paints a dot-matrix copy of the picture.'
  },
  {
    q: 'Is my image uploaded to a server?',
    a: 'No. The whole conversion happens in your browser with the Canvas API. The file never leaves your device and nothing is stored.'
  },
  {
    q: 'Why does my converted picture look blocky or rough?',
    a: 'Dot mode trades detail for a program short enough to read and run fast. Choose the High quality level for more sampling points, and start from simple images with flat colour and few details.'
  },
  {
    q: 'Can I run the generated code outside this page?',
    a: 'Yes. The output uses only standard turtle commands — <code>penup</code>, <code>goto</code>, <code>pencolor(r, g, b)</code> and <code>dot</code> — so it runs unchanged in IDLE or any Python 3 with turtle installed.'
  },
  {
    q: 'How do I keep the code short?',
    a: 'Low samples up to 34 dots along the longest side. Medium uses 52 and High uses 72. A white or transparent background cuts the number of dots in the program.'
  }
]

const TOC = [
  { label: 'What this tool does', id: 'what', to: '#what' },
  { label: 'How it works', id: 'how', to: '#how' },
  { label: 'Tips for better results', id: 'tips', to: '#tips' },
  { label: 'Frequently asked questions', id: 'faq', to: '#faq' },
  { label: 'More tutorials', id: 'more', to: '#more' }
]

useSeoMeta({
  titleTemplate: '',
  title: TITLE,
  description: DESC,
  ogTitle: TITLE,
  ogDescription: DESC,
  ogType: 'website',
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
        '@type': 'WebApplication',
        name: 'Image to Python Turtle Code Converter',
        description: DESC,
        url: canonicalUrl,
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Any (web browser)',
        browserRequirements: 'Requires JavaScript and the HTML5 Canvas API',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        creator: { '@type': 'Organization', name: site.title, url: siteUrl }
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      })
    }
  ]
})

// ---- Converter state ------------------------------------------------------
type Quality = 'low' | 'medium' | 'high'
// Target sampling width (px) and turtle step (world units between samples).
const QUALITY: Record<Quality, { width: number; step: number }> = {
  low: { width: 34, step: 8 },
  medium: { width: 52, step: 6 },
  high: { width: 72, step: 4 }
}

const quality = ref<Quality>('medium')
const generatedCode = ref<string>('')
const imageName = ref<string>('')
const converting = ref(false)
const convertError = ref('')
const hasImage = ref(false)
const copied = ref(false)
const imgEl = ref<HTMLImageElement | null>(null)

let imageRequest = 0
let isExample = true

// Build one line of turtle code: pen up, jump to (x,y), set colour, draw a dot.
function dotLine(x: number, y: number, r: number, g: number, b: number, size: number) {
  return `t.penup(); t.goto(${x}, ${y}); t.pencolor(${r}, ${g}, ${b}); t.dot(${size})`
}

// Sample the drawn image on a canvas into turtle dot-mode code. Pure(ish)
// browser path: called only after an <img> is loaded (client-side).
function convertImage(img: HTMLImageElement, q: Quality): string {
  const cfg = QUALITY[q]
  const scale = cfg.width / Math.max(1, img.naturalWidth, img.naturalHeight)
  const W = Math.max(1, Math.round(img.naturalWidth * scale))
  const H = Math.max(1, Math.round(img.naturalHeight * scale))
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is not available in this browser.')
  ctx.drawImage(img, 0, 0, W, H)
  const data = ctx.getImageData(0, 0, W, H).data

  const step = cfg.step
  const dotSize = Math.max(2, Math.round(step * 1.15))
  const lines: string[] = []

  for (let row = 0; row < H; row++) {
    // Merge horizontally-adjacent near-identical colours into runs so a flat
    // region costs less than one line per pixel; each run still draws dots.
    let col = 0
    while (col < W) {
      const i = (row * W + col) * 4
      const r = data[i] ?? 255
      const g = data[i + 1] ?? 255
      const b = data[i + 2] ?? 255
      const a = data[i + 3] ?? 255
      // Transparent or near-white pixels are treated as background: skip them.
      if (a < 24 || (r > 246 && g > 246 && b > 246)) {
        col += 1
        continue
      }
      // Find the run extent where colour stays close.
      let end = col + 1
      while (end < W) {
        const j = (row * W + end) * 4
        const r2 = data[j] ?? 255
        const g2 = data[j + 1] ?? 255
        const b2 = data[j + 2] ?? 255
        const a2 = data[j + 3] ?? 255
        if (a2 < 24) break
        if (Math.abs(r - r2) + Math.abs(g - g2) + Math.abs(b - b2) > 42) break
        end += 1
      }
      // Emit a dot for each sampled column inside the run.
      for (let c = col; c < end; c++) {
        const x = Math.round((c - W / 2) * step)
        const y = Math.round((H / 2 - row) * step)
        lines.push(dotLine(x, y, r, g, b, dotSize))
      }
      col = end
    }
  }
  if (!lines.length) throw new Error('Choose an image with some color on the white or transparent background.')
  return [
    'import turtle as t',
    't.colormode(255)',
    't.speed(0)',
    't.hideturtle()',
    ...lines,
    't.done()'
  ].join('\n')
}

// Draw a small built-in smiley on a canvas so the page demos with no upload.
function makeExampleImage(): string {
  const S = 240
  const canvas = document.createElement('canvas')
  canvas.width = S
  canvas.height = S
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, S, S)
  // face
  ctx.beginPath()
  ctx.arc(S / 2, S / 2, S * 0.42, 0, Math.PI * 2)
  ctx.fillStyle = '#ffe178'
  ctx.fill()
  ctx.lineWidth = 10
  ctx.strokeStyle = '#f5b700'
  ctx.stroke()
  // eyes
  ctx.fillStyle = '#2b2b2b'
  for (const ex of [S * 0.36, S * 0.64]) {
    ctx.beginPath()
    ctx.arc(ex, S * 0.4, S * 0.05, 0, Math.PI * 2)
    ctx.fill()
  }
  // smile
  ctx.beginPath()
  ctx.lineWidth = 9
  ctx.strokeStyle = '#c0392b'
  ctx.arc(S / 2, S * 0.52, S * 0.22, Math.PI * 0.18, Math.PI * 0.82)
  ctx.stroke()
  return canvas.toDataURL('image/png')
}

function loadImage(url: string, file?: File) {
  const request = ++imageRequest
  hasImage.value = false
  convertError.value = ''
  generatedCode.value = ''
  imageName.value = file?.name || 'Example smiley'
  const img = new Image()
  img.onload = () => {
    if (file) URL.revokeObjectURL(url)
    if (request !== imageRequest) return
    isExample = !file
    imgEl.value = img
    hasImage.value = true
    doConvert()
  }
  img.onerror = () => {
    if (file) URL.revokeObjectURL(url)
    if (request === imageRequest) convertError.value = 'Could not read that image file.'
  }
  img.src = url
}

function doConvert() {
  convertError.value = ''
  const img = imgEl.value
  if (!img) {
    convertError.value = 'Please choose an image first.'
    return
  }
  converting.value = true
  try {
    copied.value = false
    generatedCode.value = convertImage(img, quality.value)
    if (!isExample) trackTurtleEvent('image_convert', { quality: quality.value })
  } catch (e: any) {
    generatedCode.value = ''
    convertError.value = e && e.message ? e.message : 'Conversion failed.'
  } finally {
    converting.value = false
  }
}

function onFileChange(ev: Event) {
  const input = ev.target as HTMLInputElement
  const file = input.files && input.files[0]
  if (!file) return
  readFile(file)
  input.value = ''
}

function readFile(file: File) {
  if (!file.type.startsWith('image/')) {
    convertError.value = 'That file is not an image. Please choose a PNG, JPG or GIF.'
    return
  }
  loadImage(URL.createObjectURL(file), file)
}

function onDrop(ev: DragEvent) {
  ev.preventDefault()
  const file = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0]
  if (file) readFile(file)
}

function setQuality(q: Quality) {
  if (quality.value === q) return
  quality.value = q
  if (hasImage.value && imgEl.value) doConvert()
}

async function copyCode() {
  if (!generatedCode.value) return
  try {
    await navigator.clipboard.writeText(generatedCode.value)
    copied.value = true
    trackTurtleEvent('code_copy', { example: 'image-to-code' })
    window.setTimeout(() => { copied.value = false }, 1400)
  } catch {
    convertError.value = 'Select the generated code and copy it manually.'
  }
}

const lineCount = computed(() => (generatedCode.value ? generatedCode.value.split('\n').length : 0))

onMounted(() => {
  // Keep the automatic preview out of user conversion counts.
  const url = makeExampleImage()
  if (url) loadImage(url)
})
</script>

<template>
  <div class="img-tool-page">
    <section class="hero">
      <p class="eyebrow">Python turtle · online converter</p>
      <h1>Image to Python Turtle Code Converter</h1>
      <p class="lead">
        Upload a picture and turn it into runnable <strong>Python turtle</strong> code, right in your
        browser. Choose a quality level, preview the drawing and copy the complete Python program.
        The code includes <code>t.colormode(255)</code> for desktop Python.
        Nothing is uploaded — the conversion happens entirely on your device.
      </p>
    </section>

    <ClientOnly>
      <section class="tool" aria-label="Image to turtle code converter">
        <div
          class="dropzone"
          :class="{ 'has-image': hasImage }"
          @dragover.prevent
          @drop="onDrop"
        >
          <div class="dropzone-inner">
            <p class="drop-title">Drop an image here, or</p>
            <label class="upload-btn">
              <input type="file" accept="image/*" class="visually-hidden" @change="onFileChange">
              Choose an image
            </label>
            <p class="drop-note">{{ imageName || 'No image selected yet — the example below is ready to convert.' }}</p>
          </div>
        </div>

        <div class="controls">
          <div class="quality">
            <span class="quality-label">Quality</span>
            <div class="seg" role="group" aria-label="Conversion quality">
              <button type="button" :class="{ active: quality === 'low' }" @click="setQuality('low')">Low</button>
              <button type="button" :class="{ active: quality === 'medium' }" @click="setQuality('medium')">Medium</button>
              <button type="button" :class="{ active: quality === 'high' }" @click="setQuality('high')">High</button>
            </div>
          </div>
          <button type="button" class="convert-btn" :disabled="!hasImage || converting" @click="doConvert">
            {{ converting ? 'Converting…' : 'Convert' }}
          </button>
        </div>

        <p v-if="convertError" class="convert-error">{{ convertError }}</p>

        <div class="nuxt-code-panel" data-code-panel>
          <div class="nuxt-code-toolbar">
            <span>Python <template v-if="lineCount">· {{ lineCount }} lines</template></span>
            <button type="button" data-copy-code :disabled="!generatedCode" @click="copyCode">
              {{ copied ? 'Copied' : 'Copy' }}
            </button>
          </div>
          <pre><code>{{ generatedCode || '# Your generated turtle code will appear here.' }}</code></pre>
        </div>

        <TurtleRunner
          v-if="generatedCode"
          :key="generatedCode"
          :code="generatedCode"
          title="Image to turtle code"
          example="image-to-code"
          lang="en"
        />
      </section>
    </ClientOnly>

    <noscript>
      <p class="noscript">
        The converter needs JavaScript and the HTML5 Canvas API to run in your browser. You can still
        read the explanation below, or copy the reference pattern and run it in your own Python
        environment.
      </p>
    </noscript>

    <section id="what" class="block">
      <h2>What this tool does</h2>
      <p>
        This page converts a raster image — a photo, logo, icon or drawing — into a
        <strong>Python turtle program</strong> you can read, copy and run. Instead of tracing
        outlines, it works like a low-resolution dot matrix: your image is shrunk to a small grid,
        and every coloured cell becomes one <code>dot()</code> command at a matching turtle
        coordinate. Run the result and the turtle stamps the picture back, one dot at a time.
      </p>
      <p>
        The output is plain, ordinary turtle code. There are no special libraries, no image files
        and nothing proprietary — just <code>penup</code>, <code>goto</code>,
        <code>pencolor(r, g, b)</code> and <code>dot</code>, so it runs unchanged in IDLE or any
        Python 3 environment with the built-in <code>turtle</code> module.
      </p>
    </section>

    <section id="how" class="block">
      <h2>How it works</h2>
      <ol class="how">
        <li>
          <strong>Down-sample.</strong> The image is drawn onto a hidden canvas and reduced to a
          small grid (its width depends on the quality level). Fewer pixels means a shorter
          program.
        </li>
        <li>
          <strong>Read every cell.</strong> Each cell's colour is read as an RGB triplet. Cells that
          are transparent or near-white are treated as background and skipped.
        </li>
        <li>
          <strong>Merge flat runs.</strong> Horizontally adjacent cells with nearly the same colour
          are grouped so a solid region is summarised efficiently instead of repeated blindly.
        </li>
        <li>
          <strong>Emit dot commands.</strong> For each sampled cell the converter writes one line:
          <code>t.penup(); t.goto(x, y); t.pencolor(r, g, b); t.dot(size)</code>. Image coordinates
          are mapped so the centre of the picture is the turtle origin <code>(0, 0)</code> with
          y pointing up.
        </li>
        <li>
          <strong>Run it.</strong> The generated string is handed to the live runner below, which
          executes the same <code>turtle</code> commands in the browser and animates the drawing.
        </li>
      </ol>
    </section>

    <section id="tips" class="block">
      <h2>Tips for better results</h2>
      <ul class="tips">
        <li><strong>Start simple.</strong> Logos, icons and flat-colour cartoons convert far more cleanly than busy photographs.</li>
        <li><strong>Use a white background.</strong> The converter skips near-white and transparent pixels to reduce the program size.</li>
        <li><strong>Raise the quality level</strong> when you want more detail; drop it to Low when you want a compact program that runs almost instantly.</li>
        <li><strong>Mind the size.</strong> A high grid can produce thousands of lines. Copy the program to edit it in your own Python environment.</li>
      </ul>
    </section>

    <section id="faq" class="block">
      <h2>Frequently asked questions</h2>
      <dl class="faq">
        <template v-for="f in FAQ" :key="f.q">
          <dt>{{ f.q }}</dt>
          <dd v-html="f.a" />
        </template>
      </dl>
    </section>

    <section id="more" class="block cta">
      <h2>More Python turtle tutorials</h2>
      <p>
        Prefer hand-written programs? Browse our gallery of
        <a href="/en/python-turtle-code/">Python turtle code to copy and paste</a>, look up
        <a href="/en/python-turtle-colors/">turtle colour names with RGB and hex codes</a>, or grab
        the <a href="/en/python-turtle-cheatsheet/">one-page turtle cheatsheet</a> for every command
        this converter uses. Or head back to
        <a href="/en/">all Python turtle tutorials</a>.
      </p>
    </section>
  </div>
</template>

<style scoped>
.img-tool-page { max-width: 1080px; margin: 0 auto; padding: 2.5rem 1.25rem 4rem; color: #1f2933; line-height: 1.65; }
.hero { margin-bottom: 2rem; }
.eyebrow { text-transform: uppercase; letter-spacing: .08em; font-size: .78rem; font-weight: 700; color: #6b7280; margin: 0 0 .5rem; }
h1 { font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.2; margin: 0 0 1rem; color: #111827; }
.lead { font-size: 1.08rem; color: #374151; margin: 0; }
.tool { margin: 0 0 2.75rem; border: 1px solid #e5e7eb; border-radius: 14px; padding: 1.1rem; background: #fff; box-shadow: 0 10px 30px -20px rgba(15,23,42,.4); }
.dropzone { overflow-wrap: anywhere; border: 2px dashed #cbd5e1; border-radius: 12px; padding: 1.6rem 1rem; text-align: center; background: #f8fafc; transition: border-color .15s, background .15s; }
.dropzone.has-image { border-color: #86efac; background: #f0fdf4; }
.dropzone-inner { display: flex; flex-direction: column; align-items: center; gap: .55rem; }
.drop-title { margin: 0; font-weight: 700; color: #334155; }
.upload-btn { display: inline-block; cursor: pointer; background: #4f46e5; color: #fff; font-weight: 700; font-size: .9rem; padding: .5rem 1.1rem; border-radius: .5rem; }
.upload-btn:hover { background: #4338ca; }
.visually-hidden { position: absolute; width: 1px; height: 1px; opacity: 0; overflow: hidden; }
.drop-note { margin: 0; font-size: .82rem; color: #6b7280; }
.controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin: 1rem 0 .6rem; }
.quality { display: inline-flex; align-items: center; gap: .55rem; }
.quality-label { font-size: .82rem; font-weight: 700; color: #475569; }
.seg { display: inline-flex; border: 1px solid #cbd5e1; border-radius: .5rem; overflow: hidden; }
.seg button { border: 0; background: #fff; color: #334155; font-size: .82rem; font-weight: 600; padding: .4rem .85rem; cursor: pointer; }
.seg button + button { border-left: 1px solid #cbd5e1; }
.seg button.active { background: #4f46e5; color: #fff; }
.convert-btn { background: #16a34a; color: #fff; font-weight: 700; font-size: .9rem; padding: .5rem 1.4rem; border: 1px solid #15803d; border-radius: .5rem; cursor: pointer; }
.convert-btn:disabled { opacity: .55; cursor: not-allowed; }
.convert-error { margin: .4rem 0 0; color: #b91c1c; font-size: .84rem; }
.block { margin: 0 0 2.5rem; }
h2 { font-size: 1.45rem; margin: 0 0 1rem; color: #111827; }
.how { padding-left: 1.25rem; }
.how li { margin: 0 0 .6rem; }
.tips { padding-left: 1.25rem; }
.tips li { margin: 0 0 .5rem; }
.faq dt { font-weight: 700; margin: 1.1rem 0 .25rem; color: #111827; }
.faq dd { margin: 0 0 .5rem; color: #374151; }
.cta { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 1.5rem; }
.cta a { font-weight: 600; color: #1d4ed8; text-decoration: none; }
.cta a:hover { text-decoration: underline; }
.noscript { background: #fffbeb; border: 1px solid #fde68a; border-radius: 10px; padding: .8rem 1rem; color: #92400e; font-size: .88rem; }
.nuxt-code-panel pre { max-height: 16rem; }
p code { background: #f1f5f9; padding: .1rem .35rem; border-radius: .3rem; font-size: .88em; }
</style>
