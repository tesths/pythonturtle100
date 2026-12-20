<script setup lang="ts">
import site from '#content-data/site.json'
import {
  ENGLISH_SITE_NAME,
  ENGLISH_SITE_SUBTITLE,
  isEnglishPath
} from '~/utils/englishCatalog'

const route = useRoute()
const isEnglish = computed(() => isEnglishPath(route.path))
const brandTitle = computed(() => isEnglish.value ? ENGLISH_SITE_NAME : site.title)
const brandSubtitle = computed(() => isEnglish.value ? ENGLISH_SITE_SUBTITLE : site.subtitle)
</script>

<template>
  <span class="app-logo">
    <span class="app-logo-mark" aria-hidden="true">Py</span>
    <span class="app-logo-copy">
      <span class="app-logo-title">{{ brandTitle }}</span>
      <span class="app-logo-subtitle">{{ brandSubtitle }}</span>
    </span>
  </span>
</template>
