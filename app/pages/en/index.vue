<script setup lang="ts">
import site from '#content-data/site.json'
import {
  ENGLISH_GROUPS,
  ENGLISH_HUB_DESCRIPTION,
  ENGLISH_HUB_PATH,
  ENGLISH_HUB_TITLE,
  ENGLISH_PAGES
} from '~/utils/englishCatalog'

definePageMeta({ layout: false })

const siteUrl = site.url
const canonicalUrl = siteUrl + ENGLISH_HUB_PATH
const ogImage = `${siteUrl}/og-default.png`
const hubTitle = ENGLISH_HUB_TITLE
const hubDescription = ENGLISH_HUB_DESCRIPTION

const quickTools = [
  { label: 'Code gallery', to: '/en/python-turtle-code/' },
  { label: 'Command cheat sheet', to: '/en/python-turtle-cheatsheet/' },
  { label: 'Color reference', to: '/en/python-turtle-colors/' },
  { label: 'Image to code', to: '/en/python-turtle-image-to-code/' }
]

const itemListElement = ENGLISH_PAGES.map((item, index) => ({
  '@type': 'ListItem',
  position: index + 1,
  name: item.title,
  url: siteUrl + item.path
}))

useSeoMeta({
  titleTemplate: '',
  title: hubTitle,
  description: hubDescription,
  ogTitle: hubTitle,
  ogDescription: hubDescription,
  ogType: 'website',
  ogUrl: canonicalUrl,
  ogImage,
  twitterCard: 'summary_large_image',
  twitterTitle: hubTitle,
  twitterDescription: hubDescription,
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
        '@type': 'CollectionPage',
        name: hubTitle,
        description: hubDescription,
        url: canonicalUrl,
        inLanguage: 'en',
        isAccessibleForFree: true,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: itemListElement.length,
          itemListElement
        }
      })
    }
  ]
})
</script>

<template>
  <UContainer class="english-hub-container">
    <div class="english-hub">
      <UPageHeader
        headline="Python Turtle · English learning hub"
        :title="hubTitle"
        :description="hubDescription"
      >
        <template #links>
          <UBadge color="neutral" variant="subtle" icon="i-lucide-languages">
            English
          </UBadge>
          <UBadge color="primary" variant="subtle" icon="i-lucide-play">
            Live in-browser demos
          </UBadge>
        </template>
      </UPageHeader>

      <nav class="hub-quick-links" aria-label="Popular Python turtle tools">
        <span class="hub-quick-links-label">Jump straight in</span>
        <UButton
          v-for="tool in quickTools"
          :key="tool.to"
          :to="tool.to"
          :label="tool.label"
          color="neutral"
          variant="soft"
          icon="i-lucide-arrow-right"
          trailing
        />
      </nav>

      <section
        v-for="group in ENGLISH_GROUPS"
        :id="group.id"
        :key="group.id"
        class="hub-section"
        :aria-labelledby="`hub-${group.id}`"
      >
        <div class="hub-section-head">
          <p class="hub-eyebrow">{{ group.eyebrow }}</p>
          <h2 :id="`hub-${group.id}`">{{ group.title }}</h2>
          <p>{{ group.description }}</p>
        </div>

        <div class="hub-grid">
          <article
            v-for="item in group.items"
            :key="item.path"
            class="hub-card"
          >
            <h3>
              <NuxtLink :to="item.path">{{ item.title }}</NuxtLink>
            </h3>
            <p>{{ item.summary }}</p>
            <span class="hub-card-cta">Open tutorial →</span>
          </article>
        </div>
      </section>
    </div>
  </UContainer>
</template>

<style scoped>
.english-hub-container {
  padding-top: 2.25rem;
  padding-bottom: 4rem;
}

.english-hub {
  max-width: 68rem;
  margin: 0 auto;
}

.hub-quick-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  margin: 0.25rem 0 2.5rem;
  padding: 1rem 1.1rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.9rem;
  background: color-mix(in srgb, var(--ui-bg-elevated) 72%, transparent);
}

.hub-quick-links-label {
  margin-right: 0.25rem;
  color: var(--ui-text-muted);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.hub-section {
  scroll-margin-top: calc(var(--docs-header-height) + 1.5rem);
  padding: 2rem 0 2.4rem;
  border-top: 1px solid var(--ui-border);
}

.hub-section-head {
  max-width: 48rem;
  margin-bottom: 1.35rem;
}

.hub-eyebrow {
  margin: 0 0 0.35rem;
  color: var(--ui-primary);
  font-size: 0.76rem;
  font-weight: 750;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.hub-section-head h2 {
  margin: 0 0 0.45rem;
  color: var(--ui-text-highlighted);
  font-size: clamp(1.35rem, 2.5vw, 1.7rem);
  font-weight: 750;
  letter-spacing: -0.025em;
}

.hub-section-head p:last-child {
  margin: 0;
  color: var(--ui-text-muted);
  line-height: 1.7;
}

.hub-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 1rem;
}

.hub-card {
  display: flex;
  min-width: 0;
  flex-direction: column;
  padding: 1.1rem 1.15rem;
  border: 1px solid var(--ui-border);
  border-radius: 0.85rem;
  background: var(--ui-bg);
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
}

.hub-card:hover {
  border-color: color-mix(in srgb, var(--ui-primary) 45%, var(--ui-border));
  box-shadow: 0 12px 28px -22px color-mix(in srgb, var(--ui-primary) 55%, transparent);
  transform: translateY(-1px);
}

.hub-card h3 {
  margin: 0 0 0.55rem;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.45;
}

.hub-card h3 a {
  color: var(--ui-text-highlighted);
  text-decoration: none;
}

.hub-card h3 a:hover {
  color: var(--ui-primary);
  text-decoration: underline;
  text-underline-offset: 0.18em;
}

.hub-card p {
  flex: 1;
  margin: 0 0 0.9rem;
  color: var(--ui-text-muted);
  font-size: 0.9rem;
  line-height: 1.65;
}

.hub-card-cta {
  color: var(--ui-primary);
  font-size: 0.8rem;
  font-weight: 700;
}

@media (max-width: 640px) {
  .english-hub-container {
    padding-top: 1.5rem;
  }

  .hub-quick-links {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
