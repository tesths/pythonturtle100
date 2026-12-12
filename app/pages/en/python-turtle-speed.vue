<script setup lang="ts">
import site from '#content-data/site.json'

// English single-topic page: controlling the turtle's drawing speed.
definePageMeta({ layout: false })

const siteUrl = site.url
const canonicalUrl = siteUrl + '/en/python-turtle-speed/'
const ogImage = siteUrl + '/og-default.png'
const TITLE = 'Python Turtle Speed — Set It, Max It Out, Slow It Down'
const DESC =
  'Control how fast Python turtle draws with speed(): what 0–10 mean, the fastest/fast/normal/slow/slowest strings, and how to make big drawings finish instantly.'

const CODE = "import turtle as t\n\n# speed(0) = fastest: no animation, the shape appears at once\nt.speed(0)\nfor i in range(4):\n    t.forward(120)\n    t.right(90)"

const CODE2 = "import turtle as t\n\nt.speed(0)\nt.pencolor(\"purple\")\nfor i in range(36):\n    t.circle(80)\n    t.right(10)"

const BODY_HTML = "<p><code>t.speed()</code> sets how fast the turtle draws. It does not change the shape at all \u2014 only how long you wait to see it. On a big pattern made of thousands of little steps, the speed setting is the difference between a few seconds and a few minutes, so knowing the scale (and how to jump to the fastest setting) is one of the most useful things to learn early.</p>\n          <p>The value you pass is an integer from <code>0</code> to <code>10</code>, or one of a set of named strings. This page explains what each number means, when to use the fastest setting, and ends with a complete program you can run.</p>\n          <h2 id=\"the-code\">The code</h2>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\n# speed(0) = fastest: no animation, the shape appears at once\nt.speed(0)\nfor i in range(4):\n    t.forward(120)\n    t.right(90)</code></pre></div>\n          <h2 id=\"how-it-works\">How it works</h2>\n          <ul><li><code>t.speed(0)</code> turns off animation entirely \u2014 the turtle jumps straight to the finished drawing. This is the fastest speed and the one to use for large or complex shapes.</li><li><code>t.speed(1)</code> is the <em>slowest</em> animating speed: you watch the turtle crawl, which is great for a first demo or teaching.</li><li><code>t.speed(10)</code> is the fastest animating speed \u2014 still a smooth animation, but as quick as the animation goes.</li><li>Numbers in between (<code>1</code> to <code>10</code>) scale smoothly from slowest to fast animating: <code>3</code> is <code>\"slow\"</code>, <code>6</code> is <code>\"normal\"</code>, <code>10</code> is <code>\"fast\"</code>.</li><li>Named strings are just friendly aliases: <code>\"fastest\"</code> = 0, <code>\"fast\"</code> = 10, <code>\"normal\"</code> = 6, <code>\"slow\"</code> = 3, <code>\"slowest\"</code> = 1.</li><li>The speed only affects drawing; the final result is identical whatever value you choose.</li></ul>\n          <h2 id=\"step-by-step\">Step by step</h2>\n          <ol><li><strong>Start fast.</strong> Begin your program with <code>t.speed(0)</code> so long loops do not take forever.</li><li><strong>Draw the shape.</strong> Keep the usual <code>forward</code> / <code>right</code> calls \u2014 speed changes only timing, not the lines.</li><li><strong>Slow it for a demo.</strong> If you want the class to watch it draw, switch to <code>t.speed(1)</code> or <code>t.speed(\"slowest\")</code>.</li><li><strong>Speed up again.</strong> Put <code>t.speed(0)</code> back when you loop thousands of times, such as a dense mandala.</li></ol>\n          <h2 id=\"common-mistakes\">Common mistakes</h2>\n          <ul><li>Thinking <code>speed(0)</code> means \"zero speed\" (stopped) \u2014 it actually means the <em>maximum</em> speed, no animation.</li><li>Leaving the default speed on a huge loop and assuming the program has frozen \u2014 it is just drawing slowly.</li><li>Passing an out-of-range number like <code>speed(20)</code> \u2014 turtle raises an error or clamps it; stick to 0\u201310.</li><li>Using <code>turtle.delay()</code> where <code>speed()</code> was meant \u2014 they are different controls.</li><li>Expecting a different drawing at a different speed \u2014 the picture is always the same.</li></ul>\n          <h2 id=\"try-it-yourself\">Try it yourself</h2>\n          <p>Change <code>t.speed(0)</code> to <code>t.speed(1)</code> to watch the same square crawl, or replace it with <code>t.speed(\"fastest\")</code>. Then try a big loop like this one and notice how <code>speed(0)</code> finishes almost instantly:</p>\n          <div class=\"nuxt-code-panel\" data-code-panel><div class=\"nuxt-code-toolbar\"><span>Python</span><button type=\"button\" data-copy-code>Copy</button></div><pre><code>import turtle as t\n\nt.speed(0)\nt.pencolor(&quot;purple&quot;)\nfor i in range(36):\n    t.circle(80)\n    t.right(10)</code></pre></div>\n          <h2 id=\"faq\">Frequently asked questions</h2>\n          <h3>What does speed(0) mean in Python turtle?</h3>\n          <p><code>speed(0)</code> is the fastest setting: it turns off animation so the turtle jumps straight to the finished drawing. It is the opposite of \"stopped\" \u2014 use it for large shapes that would otherwise take a long time.</p>\n          <h3>What is the slowest turtle speed?</h3>\n          <p><code>speed(1)</code> (or <code>speed(\"slowest\")</code>) is the slowest animating speed. <code>speed(0)</code> is not slow at all \u2014 it is the fastest.</p>\n          <h3>What is the difference between speed(0) and speed(10)?</h3>\n          <p><code>speed(10)</code> is the fastest <em>animated</em> speed; <code>speed(0)</code> skips the animation entirely, so it is even faster and the drawing appears at once.</p>\n          <h3>Why is my turtle drawing so slow?</h3>\n          <p>Large shapes drawn with thousands of tiny steps are slow at the default speed. Add <code>t.speed(0)</code> at the top of your program to make them finish almost instantly \u2014 the result is the same picture.</p>\n          <h2 id=\"more\">More Python turtle tutorials</h2>\n          <p>Add color to your fast drawings with the <a href=\"/en/python-turtle-colors/\">full color-name chart</a>, grab a <a href=\"/en/python-turtle-code/\">ready-to-run code gallery</a>, then browse all the <a href=\"/\">Python turtle tutorials</a>.</p>"

const FAQ: [string, string][] = [
  ['What does speed(0) mean in Python turtle?', 'speed(0) is the fastest setting: it turns off animation so the turtle jumps straight to the finished drawing. It is the opposite of "stopped" — use it for large shapes that would otherwise take a long time.'],
  ['What is the slowest turtle speed?', 'speed(1) (or speed("slowest")) is the slowest animating speed. speed(0) is not slow at all — it is the fastest.'],
  ['What is the difference between speed(0) and speed(10)?', 'speed(10) is the fastest animated speed; speed(0) skips the animation entirely, so it is even faster and the drawing appears at once.'],
  ['Why is my turtle drawing so slow?', 'Large shapes drawn with thousands of tiny steps are slow at the default speed. Add t.speed(0) at the top of your program to make them finish almost instantly — the result is the same picture.']
]
const STEPS = [
  { name: 'Start fast', text: 'Begin your program with t.speed(0) so long loops do not take forever.', pos: 1 },
  { name: 'Draw the shape', text: 'Keep the usual forward / right calls — speed changes only timing, not the lines.', pos: 2 },
  { name: 'Slow it for a demo', text: 'To watch it draw, switch to t.speed(1) or t.speed("slowest").', pos: 3 },
  { name: 'Speed up again', text: 'Put t.speed(0) back when you loop thousands of times, such as a dense mandala.', pos: 4 }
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

          <TurtleRunner :code="CODE" title="Square at speed(0)" lang="en" />

          <div class="post-tags">
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">python</UBadge>
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">turtle</UBadge>
            <UBadge color="primary" variant="subtle" icon="i-lucide-tag">speed</UBadge>
          </div>
        </UPageBody>
      </div>
    </UPage>
  </UContainer>
</template>
