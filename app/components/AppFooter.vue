<script setup lang="ts">
import {
  ENGLISH_HUB_PATH,
  ENGLISH_SITE_NAME,
  isEnglishPath
} from '~/utils/englishCatalog'

const { footer } = useAppConfig()
const route = useRoute()
const isEnglish = computed(() => isEnglishPath(route.path))
const credits = computed(() => isEnglish.value
  ? `© ${new Date().getFullYear()} ${ENGLISH_SITE_NAME}`
  : footer?.credits)
const footerLinks = computed(() => isEnglish.value
  ? [
      { to: ENGLISH_HUB_PATH, label: 'English hub', icon: 'i-lucide-house' },
      { to: '/en/python-turtle-code/', label: 'Code gallery', icon: 'i-lucide-code' },
      { to: '/en/python-turtle-cheatsheet/', label: 'Cheat sheet', icon: 'i-lucide-book-open' },
      { to: '/en/python-turtle-colors/', label: 'Colors', icon: 'i-lucide-palette' }
    ]
  : [
      { to: '/category/', label: '分类', icon: 'i-lucide-folder-tree' },
      { to: '/archives/', label: '归档', icon: 'i-lucide-archive' },
      { to: '/tag/', label: '标签', icon: 'i-lucide-tags' }
    ])
</script>

<template>
  <UFooter :ui="{ right: 'flex-wrap gap-y-1' }">
    <template #left>
      <span>{{ credits }}</span>
    </template>

    <template #right>
      <UButton
        v-for="link in footerLinks"
        :key="link.to"
        :to="link.to"
        :icon="link.icon"
        :label="link.label"
        color="neutral"
        variant="ghost"
        size="sm"
      />
    </template>
  </UFooter>
</template>
