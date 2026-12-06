<script setup lang="ts">
import site from '#content-data/site.json'

definePageMeta({ layout: false })

const siteUrl = site.url
const canonicalUrl = siteUrl + "/en/python-turtle-branch/"
const ogImage = siteUrl + '/og-default.png'
const TITLE = "How to Draw a Branch (Leaf Sprig) in Python Turtle"
const DESC = "This six-branch sprig shows how a function plus a rotation loop can stamp one shape around a centre. Draw one branch, turn 60°, repeat six times."

const CODE = "import turtle as t\ndef zhi():\n    for i in range(0,2):\n        t.fd(30)\n        t.lt(30)\n        t.fd(10)\n        t.bk(10)\n        t.rt(60)\n        t.fd(10)\n        t.bk(10)\n        t.lt(30)\n    t.fd(30)\n    t.rt(30)\n    for i in range(0,2):\n        t.fd(10)\n        t.lt(60)\n        t.fd(10)\n        t.lt(120)\n    t.lt(30)\n    t.bk(90)\n    return\n\nt.lt(90)\nfor i in range(0,6):\n    zhi()\n    t.rt(60)"
const KEYPOINTS: string[] = ["`def zhi()` draws one complete branch.","`for i in range(0, 2)` draws the two symmetric halves.","`t.fd` / `t.bk` make the forking twigs.","The outer loop turns `t.rt(60)` to place 6 branches."]
const STEPS: { name: string; text: string; pos: number }[] = [{"name":"Draw one branch","text":"`zhi()` draws a central stem with two forked twigs and returns to the start.","pos":1},{"name":"Space them out","text":"Turn `t.lt(90)` to start, then the loop calls `zhi()` 6 times turning `t.rt(60)` between each.","pos":2},{"name":"Full sprig","text":"Six branches at 60° intervals fill the circle evenly.","pos":3}]
const MISTAKES: string[] = ["Wrong turn between branches (not 60°) — they bunch up or leave a gap.","The function not returning to the start — branches drift off-centre.","Mismatched fd/bk lengths — the twigs look uneven."]
const PRACTICE = "Change `t.rt(60)` and `range(0, 6)` together to make more or fewer branches, e.g. 8 branches at 45°."
const PRACTICE_HTML = computed(() => PRACTICE.replace(/`([^`]+)`/g, '<code>$1</code>'))
const FAQ: [string,string][] = [["How do I draw a branch or leaf sprig in Python turtle?","Define a function that draws one forked branch, then call it several times turning between calls (e.g. six branches turning 60 degrees each) to spread them around a centre."],["Why use a function for repeated shapes?","A function draws one unit once and reuses it, so placing many branches is just a short loop instead of duplicated code."]]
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

    <p class="intro">{{ "Each branch is a small forked shape drawn by the `zhi()` function. Calling it 6 times, turning 60 degrees between calls, spreads six branches evenly around the centre." }}</p>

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
