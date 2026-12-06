<script setup lang="ts">
import site from '#content-data/site.json'

definePageMeta({ layout: false })

const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-staircase/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Staircase in Python Turtle"
const DESC = "A staircase is one tiny unit repeated: up, over, done — five times. The turtle must return to \"up\" before each step, which is what the alternating right and left turns do."

const CODE = "import turtle as t\nt.lt(90)\nfor i in range(0, 5):\n    t.fd(50)\n    t.rt(90)\n    t.fd(50)\n    t.lt(90)"
const KEYPOINTS: string[] = ["`t.lt(90)` points the turtle up at the start.","`t.fd(50)` draws each step edge.","`t.rt(90)` then `t.lt(90)` go out and back to \"up\".","`for i in range(0, 5)` repeats for 5 steps."]
const STEPS: { name: string; text: string; pos: number }[] = [{"name":"Face up","text":"`t.lt(90)` turns the turtle to face up.","pos":1},{"name":"One step","text":"`t.fd(50)` up, `t.rt(90)` to the right, `t.fd(50)` across, `t.lt(90)` back to up.","pos":2},{"name":"Repeat","text":"The loop repeats this unit 5 times to climb the staircase.","pos":3}]
const MISTAKES: string[] = ["Skipping the initial `t.lt(90)` — the staircase goes sideways.","Only one turn per step — the turtle's heading drifts and steps don't line up.","Unequal vertical/horizontal edges — the stairs look uneven."]
const PRACTICE = "Change the step count `range(0, 5)` or the step size `50` to build a taller or smaller staircase."
const PRACTICE_HTML = computed(() => PRACTICE.replace(/`([^`]+)`/g, '<code>$1</code>'))
const FAQ: [string,string][] = [["How do I draw a staircase in Python turtle?","Repeat a step made of two 50-pixel edges with 90-degree turns, ending back facing up: `for i in range(5): t.fd(50); t.rt(90); t.fd(50); t.lt(90)`."],["Why the left turn after the right turn?","The right turn goes from the vertical edge to the horizontal edge; the left turn brings the turtle back to facing up so each step starts aligned."]]
const RUNNER_TITLE = 'Python turtle example'

const copied = ref(false)
async function copyCode(){
  try{
    if(import.meta.client && navigator?.clipboard) await navigator.clipboard.writeText(CODE)
    copied.value = true; setTimeout(()=>{copied.value=false},1200)
  }catch(e){ copied.value=false }
}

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
        '@type': 'HowTo',
        name: TITLE,
        description: DESC,
        totalTime: 'PT3M',
        estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
        tool: [{ '@type': 'HowToTool', name: 'Python 3 with the turtle module' }],
        step: STEPS.map(st => ({ '@type': 'HowToStep', name: st.name, text: st.text, position: st.pos }))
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
  <article class="en-shape-page">
    <p class="eyebrow"><a href="/en/python-turtle-colors/">Python turtle</a> · drawing tutorial</p>
    <h1>{{ TITLE }}</h1>
    <p class="lead">{{ DESC }}</p>

    <p class="intro">{{ "Each step is a vertical edge and a horizontal edge of 50 pixels with 90-degree corners. After every step the turtle turns back to \"up\" so the next step starts cleanly." }}</p>

    <section>
      <h2>The code</h2>
      <div class="snippet">
        <div class="snippet-head"><span>Python</span><button class="copy-btn" @click="copyCode">{{ copied ? 'Copied!' : 'Copy' }}</button></div>
        <pre><code>{{ CODE }}</code></pre>
      </div>
      <TurtleRunner :code="CODE" :title="RUNNER_TITLE" lang="en" />
    </section>

    <section>
      <h2>How it works</h2>
      <ul class="keypoints">
        <li v-for="(k, i) in KEYPOINTS" :key="i" v-html="k.replace(/\`([^\`]+)\`/g, '<code>$1</code>')"></li>
      </ul>
    </section>

    <section>
      <h2>Step by step</h2>
      <ol class="steps">
        <li v-for="(st, i) in STEPS" :key="i">
          <strong>{{ st.name }}.</strong> <span v-html="st.text.replace(/\`([^\`]+)\`/g, '<code>$1</code>')"></span>
        </li>
      </ol>
    </section>

    <section>
      <h2>Common mistakes</h2>
      <ul class="mistakes">
        <li v-for="(m, i) in MISTAKES" :key="i" v-html="m.replace(/\`([^\`]+)\`/g, '<code>$1</code>')"></li>
      </ul>
    </section>

    <section>
      <h2>Try it yourself</h2>
      <p v-html="PRACTICE_HTML"></p>
    </section>

    <section>
      <h2>Frequently asked questions</h2>
      <dl class="faq">
        <template v-for="f in FAQ" :key="f[0]">
          <dt>{{ f[0] }}</dt>
          <dd>{{ f[1] }}</dd>
        </template>
      </dl>
    </section>

    <section class="related">
      <h2>More Python turtle tutorials</h2>
      <p>New to turtle colors? Start with the <a href="/en/python-turtle-colors/">full color-name chart</a>. Then try more shapes from the tutorial collection.</p>
      <a class="cta-link" href="/">Browse all 100+ Python turtle tutorials →</a>
    </section>
  </article>
</template>

<style scoped>
.en-shape-page { max-width: 820px; margin: 0 auto; padding: 2.5rem 1.25rem 4rem; color: #1f2933; line-height: 1.7; }
.eyebrow { text-transform: uppercase; letter-spacing: .06em; font-size: .78rem; font-weight: 700; color: #6b7280; margin: 0 0 .5rem; }
.eyebrow a { color: #2563eb; text-decoration: none; }
h1 { font-size: clamp(1.7rem, 4vw, 2.4rem); line-height: 1.2; margin: 0 0 1rem; color: #111827; }
.lead { font-size: 1.1rem; color: #374151; margin: 0 0 1rem; }
.intro { color: #374151; margin: 0 0 1.5rem; }
h2 { font-size: 1.35rem; margin: 2rem 0 .8rem; color: #111827; }
code { background: #f3f4f6; padding: .1em .35em; border-radius: 4px; font-size: .9em; }
ul, ol { padding-left: 1.3rem; }
li { margin: .35rem 0; }
.snippet { border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden; margin: 0 0 1rem; background: #0f172a; }
.snippet-head { display: flex; align-items: center; justify-content: space-between; padding: .5rem .9rem; background: #1e293b; color: #cbd5e1; font-size: .85rem; }
.copy-btn { background: #2563eb; color: #fff; border: 0; border-radius: 6px; padding: .25rem .7rem; font-size: .8rem; cursor: pointer; }
.snippet pre { margin: 0; padding: .9rem; overflow-x: auto; }
.snippet pre code { background: none; color: #e2e8f0; padding: 0; font-size: .85rem; line-height: 1.55; white-space: pre; }
.faq dt { font-weight: 700; margin: 1rem 0 .25rem; color: #111827; }
.faq dd { margin: 0 0 .5rem; color: #374151; }
.related { margin-top: 2.5rem; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 1.25rem 1.5rem; }
.related h2 { margin-top: 0; }
.cta-link { display: inline-block; margin-top: .5rem; font-weight: 600; color: #1d4ed8; text-decoration: none; }
.cta-link:hover { text-decoration: underline; }
</style>
