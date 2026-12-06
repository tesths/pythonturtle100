<script setup lang="ts">
import site from '#content-data/site.json'

definePageMeta({ layout: false })

const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-triangle/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Triangle in Python Turtle"
const DESC = "Drawing an equilateral triangle in Python turtle is a one-line loop — but the turn angle trips people up. It is 120°, not the 60° interior angle you might expect. Here is why."

const CODE = "# Without a loop\nimport turtle as t\n\nt.fd(100)\nt.rt(120)\nt.fd(100)\nt.rt(120)\nt.fd(100)\nt.rt(120)\n\n# With a loop\n\nfor i in range(3):\n    t.fd(100)\n    t.rt(120)"
const KEYPOINTS: string[] = ["`for i in range(3)` repeats once per side.","`t.fd(100)` draws each side 100 pixels long.","`t.rt(120)` turns the exterior angle (not the 60° interior angle).","Three 120° turns sum to 360°, closing the triangle."]
const STEPS: { name: string; text: string; pos: number }[] = [{"name":"Find the repeated step","text":"Every side is drawn the same way: move forward, then turn. That step goes in a `for` loop.","pos":1},{"name":"Loop three times","text":"A triangle has 3 sides, so `range(3)` repeats the step three times.","pos":2},{"name":"Turn the exterior angle","text":"`t.rt(120)` is the exterior angle. Writing `t.rt(60)` turns too little and the triangle won't close.","pos":3}]
const MISTAKES: string[] = ["Using 60° (the interior angle) instead of 120° (the turn angle).","Looping 2 or 4 times — wrong number of sides.","Unequal side lengths — it stops being equilateral.","Forgetting to indent both lines inside the loop."]
const PRACTICE = "Try drawing it without the loop by writing `t.fd(100); t.rt(120)` three times. Then change `t.rt(120)` to `t.lt(120)` and watch the triangle draw the other way."
const PRACTICE_HTML = computed(() => PRACTICE.replace(/`([^`]+)`/g, '<code>$1</code>'))
const FAQ: [string,string][] = [["How do I draw a triangle in Python turtle?","Use `for i in range(3): t.fd(100); t.rt(120)`. Three sides with a 120-degree exterior turn form an equilateral triangle."],["Why 120 degrees and not 60 for a triangle?","The turtle turns the exterior angle at each corner. For an equilateral triangle the interior angle is 60, so the exterior turn is 180 − 60 = 120 degrees."]]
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

    <p class="intro">{{ "An equilateral triangle has three equal sides. Turtle turns the exterior angle at each corner, which is 180 − 60 = 120 degrees — not the 60-degree interior angle." }}</p>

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
