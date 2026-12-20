<script setup lang="ts">
import {
  ENGLISH_GROUPS,
  ENGLISH_HUB_PATH,
  ENGLISH_PAGES,
  normalizeRoutePath
} from '~/utils/englishCatalog'

const route = useRoute()

const currentPath = computed(() => normalizeRoutePath(route.path))
const currentPage = computed(() => ENGLISH_PAGES.find(item => item.path === currentPath.value))
const currentGroup = computed(() => {
  if (!currentPage.value) return undefined
  return ENGLISH_GROUPS.find(group => group.id === currentPage.value?.group)
})
const relatedPages = computed(() => {
  const group = currentGroup.value
  if (!group) return []
  return group.items.filter(item => item.path !== currentPath.value)
})
</script>

<template>
  <section
    v-if="currentPage && currentGroup && relatedPages.length"
    class="english-related"
    :aria-labelledby="`english-related-${currentPage.group}`"
  >
    <UContainer>
      <div class="english-related-inner">
        <div class="english-related-head">
          <p class="english-related-eyebrow">Keep exploring · {{ currentGroup.eyebrow }}</p>
          <h2 :id="`english-related-${currentPage.group}`">{{ currentGroup.title }}</h2>
          <p>{{ currentGroup.description }}</p>
        </div>

        <nav class="english-related-nav" aria-label="Related English tutorials and tools">
          <ul>
            <li v-for="item in relatedPages" :key="item.path">
              <NuxtLink :to="item.path" :title="item.title">
                {{ item.shortTitle }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="english-related-all">
          <NuxtLink :to="ENGLISH_HUB_PATH">
            Browse all English Python turtle tutorials and tools →
          </NuxtLink>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.english-related {
  margin-top: 1rem;
  padding: 2.5rem 0 3rem;
  border-top: 1px solid var(--ui-border);
  background: color-mix(in srgb, var(--ui-bg-elevated) 55%, transparent);
}

.english-related-inner {
  max-width: 68rem;
  margin: 0 auto;
}

.english-related-eyebrow {
  margin: 0 0 0.35rem;
  color: var(--ui-primary);
  font-size: 0.75rem;
  font-weight: 750;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.english-related-head h2 {
  margin: 0 0 0.45rem;
  color: var(--ui-text-highlighted);
  font-size: clamp(1.3rem, 2.5vw, 1.6rem);
  font-weight: 750;
  letter-spacing: -0.02em;
}

.english-related-head p:last-child {
  max-width: 46rem;
  margin: 0;
  color: var(--ui-text-muted);
  font-size: 0.92rem;
  line-height: 1.7;
}

.english-related-nav {
  margin-top: 1.2rem;
}

.english-related-nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.english-related-nav a {
  display: inline-flex;
  align-items: center;
  padding: 0.42rem 0.75rem;
  border: 1px solid var(--ui-border);
  border-radius: 999px;
  background: var(--ui-bg);
  color: var(--ui-text);
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}

.english-related-nav a:hover {
  border-color: color-mix(in srgb, var(--ui-primary) 50%, var(--ui-border));
  background: color-mix(in srgb, var(--ui-primary) 7%, var(--ui-bg));
  color: var(--ui-primary);
}

.english-related-all {
  margin-top: 1.25rem;
}

.english-related-all a {
  color: var(--ui-primary);
  font-size: 0.9rem;
  font-weight: 650;
  text-decoration: none;
}

.english-related-all a:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
</style>
