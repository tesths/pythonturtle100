<script setup lang="ts">
import site from '#content-data/site.json'
import {
  ENGLISH_HUB_PATH,
  ENGLISH_SITE_NAME,
  chineseCounterpartForEnglish,
  englishCounterpartForChinese,
  isEnglishPath,
  normalizeRoutePath
} from '~/utils/englishCatalog'

const route = useRoute()
const { header } = useAppConfig()

const isEnglish = computed(() => isEnglishPath(route.path))
const currentPath = computed(() => normalizeRoutePath(route.path))

const englishMenu = [
  { label: 'Tutorials', to: ENGLISH_HUB_PATH },
  { label: 'Code gallery', to: '/en/python-turtle-code/' },
  { label: 'Cheat sheet', to: '/en/python-turtle-cheatsheet/' },
  { label: 'Colors', to: '/en/python-turtle-colors/' }
]
const englishResourcePaths = new Set(englishMenu.slice(1).map(item => item.to))

const items = computed(() => {
  if (isEnglish.value) {
    return englishMenu.map(item => ({
      ...item,
      active: item.to === ENGLISH_HUB_PATH
        ? !englishResourcePaths.has(currentPath.value)
        : currentPath.value.startsWith(item.to)
    }))
  }

  return site.menu.map((item: any) => ({
    ...item,
    active: route.path === item.to || (item.to !== '/' && route.path.startsWith(item.to))
  }))
})

const headerTitle = computed(() => isEnglish.value ? ENGLISH_SITE_NAME : site.title)
const headerTo = computed(() => isEnglish.value ? ENGLISH_HUB_PATH : (header?.to || '/'))
const desktopSecondaryLink = computed(() => isEnglish.value
  ? { to: '/en/python-turtle-image-to-code/', label: 'Image to code', icon: 'i-lucide-image' }
  : { to: '/posts/', label: '全部文章', icon: 'i-lucide-files' })
const desktopPrimaryLink = computed(() => isEnglish.value
  ? { to: ENGLISH_HUB_PATH, label: 'All tutorials', icon: 'i-lucide-book-open' }
  : { to: '/category/turtle100/', label: '100 题', icon: 'i-lucide-book-open' })

// Language switch goes directly to the translated counterpart when one exists.
// English-only pages fall back to the Chinese home; unpaired Chinese pages fall
// back to the English hub.
const langSwitch = computed(() => isEnglish.value
  ? { label: '中文', to: chineseCounterpartForEnglish(route.path), icon: 'i-lucide-languages' }
  : { label: 'EN', to: englishCounterpartForChinese(route.path), icon: 'i-lucide-languages' })
</script>

<template>
  <UHeader
    :title="headerTitle"
    :to="headerTo"
    mode="modal"
    :menu="{
      title: isEnglish ? 'Browse the English site' : '站点导航',
      description: isEnglish ? 'Tutorials, references and live tools' : '浏览分类与文章索引'
    }"
    :ui="{
      root: 'app-header',
      container: 'app-header-container',
      center: 'hidden lg:flex flex-1 justify-center',
      right: 'gap-1'
    }"
  >
    <template #title>
      <AppLogo />
    </template>

    <UNavigationMenu
      :items="items"
      color="neutral"
      variant="link"
      highlight
      class="app-header-nav"
    />

    <template #right>
      <UButton
        :to="langSwitch.to"
        :label="langSwitch.label"
        :icon="langSwitch.icon"
        color="neutral"
        variant="ghost"
        class="lang-switch"
        :aria-label="isEnglish ? 'Switch to Chinese' : 'Switch to English'"
      />
      <LazyAppSearch />
      <UButton
        :to="desktopSecondaryLink.to"
        :label="desktopSecondaryLink.label"
        :icon="desktopSecondaryLink.icon"
        color="neutral"
        variant="ghost"
        class="hidden xl:inline-flex"
      />
      <UButton
        :to="desktopPrimaryLink.to"
        :label="desktopPrimaryLink.label"
        :icon="desktopPrimaryLink.icon"
        color="primary"
        variant="soft"
        class="hidden xl:inline-flex"
      />
    </template>

    <template #body>
      <DocsNavigation mobile />
    </template>
  </UHeader>
</template>
