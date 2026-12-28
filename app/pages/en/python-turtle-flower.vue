<script setup lang="ts">
import site from '#content-data/site.json'

const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-flower/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = 'Python Turtle Flower Code to Copy, Run and Customize'
const DESC = 'Copy and paste Python turtle flower code, change the petal count, size and color, then run it online. Try a filled daisy or a plum blossom made of arcs.'

const petals = ref(8)
const radius = ref(95)
const color = ref('#ef638b')

function flowerCode() {
  return `import turtle as t

petals = ${petals.value}
radius = ${radius.value}
color = '${color.value}'

t.speed(0)
t.hideturtle()
t.color('#83385a', color)
for petal in range(petals):
    t.begin_fill()
    for side in range(2):
        t.circle(radius, 60)
        t.left(120)
    t.end_fill()
    t.left(360 / petals)

t.dot(radius * 0.38, '#ffbf26')
t.done()`
}

const program = ref(flowerCode())
const revision = ref(0)
function applySettings() {
  program.value = flowerCode()
  revision.value++
}

const blossom = `import turtle as t

def meihua(n, d):
    for i in range(n):
        t.circle(-d, 180)
        t.left(180 - 360 / n)

t.left(90)
meihua(5, 40)
t.done()`

const FAQ = [
  ['How do I change the number of petals?', 'Set petals to a whole number such as 6 or 10. The loop turns by 360 divided by that number, so the last petal meets the first.'],
  ['How do I paste this code into Python?', 'Copy the editor contents to a file called flower.py and run it with Python 3 on a computer with Tk installed. Keep t.done() at the end so the window stays open.'],
  ['Why does Python say turtle has no attribute speed?', 'A file named turtle.py can hide the standard library module. Rename your file to flower.py and restart Python.']
]
const STEPS = [
  { name: 'Draw one petal', text: 'Draw two 60° arcs with circle(radius, 60). Turn left 120° after each arc to return to the center facing the original direction.' },
  { name: 'Fill and turn', text: 'Wrap both arcs in begin_fill() and end_fill(). Turn by 360 / petals after each filled petal. Eight petals need a 45° turn.' },
  { name: 'Finish the center', text: 'Draw a gold dot over the points where the petals meet. Multiplying the radius by 0.38 keeps the center in proportion.' }
]
const TOC = [
  { id: 'the-code', label: 'Flower code' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'try-it-yourself', label: 'Plum blossom' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'more', label: 'More drawings' }
].map(item => ({ ...item, to: '#' + item.id, depth: 0 }))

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
    { rel: 'alternate', hreflang: 'zh-CN', href: siteUrl + '/turtle100-93/' },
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
        step: STEPS.map((step, index) => ({ '@type': 'HowToStep', ...step, position: index + 1 }))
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
              2026-12-28
            </UBadge>
            <UBadge color="neutral" variant="outline" icon="i-lucide-tag">
              tutorial
            </UBadge>
          </template>
        </UPageHeader>

        <UPageBody class="mt-5 space-y-4">
          <form id="the-code" class="flower-controls" aria-label="Customize flower code" @submit.prevent="applySettings">
            <label>Petals <output>{{ petals }}</output>
              <input v-model.number="petals" type="range" min="3" max="12">
            </label>
            <label>Radius <output>{{ radius }} px</output>
              <input v-model.number="radius" type="range" min="45" max="140" step="5">
            </label>
            <label>Petal color
              <input v-model="color" type="color">
            </label>
            <UButton type="submit" icon="i-lucide-refresh-cw">Generate code</UButton>
          </form>
          <p class="text-sm text-muted">Generating a flower replaces the editor contents. Use Run to try your own edits.</p>
          <TurtleRunner :key="revision" :code="program" title="Flower" example="daisy" :manual-start="revision > 0" lang="en" />

          <section class="post-content">
            <h2 id="how-it-works">How the flower works</h2>
            <ol id="step-by-step">
              <li v-for="step in STEPS" :key="step.name"><strong>{{ step.name }}.</strong> {{ step.text }}</li>
            </ol>
            <p id="common-mistakes">
              If your petals drift apart, check the indentation. Both 120° turns belong inside the
              inner loop. The turn between petals happens once per outer loop, after the fill ends.
            </p>
            <h2 id="try-it-yourself">Draw a plum blossom with half circles</h2>
            <p>
              For a rounded outline, draw a 180° arc for each petal. The negative radius bends
              each arc to the right. Try <code>meihua(3, 40)</code> or <code>meihua(4, 40)</code>
              in place of <code>meihua(5, 40)</code> to compare the outlines.
            </p>
          </section>
          <TurtleRunner :code="blossom" title="Plum blossom" example="plum-blossom" lang="en" />
          <section class="post-content">
            <h2 id="faq">Frequently asked questions</h2>
            <template v-for="[question, answer] in FAQ" :key="question">
              <h3>{{ question }}</h3>
              <p>{{ answer }}</p>
            </template>
            <h2 id="more">More drawings</h2>
            <p>
              Pick a shade from the <a href="/en/python-turtle-colors/">turtle color chart</a>,
              copy a <a href="/en/python-turtle-code/#flower">12-petal outline</a> or
              browse <a href="/en/python-turtle-code/#art">more Python turtle art programs</a>.
            </p>
          </section>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>

<style scoped>
.flower-controls {
  scroll-margin-top: 6rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
  padding: 1rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.75rem;
  background: var(--ui-bg-muted);
}
.flower-controls label { flex: 1 1 9rem; font-size: .9rem; font-weight: 600; }
.flower-controls output { float: right; font-variant-numeric: tabular-nums; }
.flower-controls input { display: block; width: 100%; margin-top: .5rem; cursor: pointer; accent-color: var(--ui-primary); }
@media (max-width: 639px) {
  .flower-controls { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .flower-controls input { min-width: 0; }
  .flower-controls label { min-width: 0; font-size: .8rem; }
  .flower-controls button { justify-content: center; }
}
</style>
