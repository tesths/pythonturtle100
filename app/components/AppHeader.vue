<script setup lang="ts">
import site from '#content-data/site.json'

const route = useRoute()
const { header } = useAppConfig()

const items = computed(() => site.menu.map((item: any) => ({
  ...item,
  active: route.path === item.to || (item.to !== '/' && route.path.startsWith(item.to))
})))

// Language switch: on English pages link back to the Chinese site, otherwise
// offer the English color cheat sheet as the entry point to the /en section.
const isEnglish = computed(() => route.path.startsWith('/en/'))
const langSwitch = computed(() => isEnglish.value
  ? { label: '中文', to: '/', icon: 'i-lucide-languages' }
  : { label: 'EN', to: '/en/python-turtle-colors/', icon: 'i-lucide-languages' })
</script>

<template>
  <UHeader
    :title="site.title"
    :to="header?.to || '/'"
    mode="modal"
    :menu="{ title: '站点导航', description: '浏览分类与文章索引' }"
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
        to="/posts/"
        label="全部文章"
        icon="i-lucide-files"
        color="neutral"
        variant="ghost"
        class="hidden xl:inline-flex"
      />
      <UButton
        to="/category/turtle100/"
        label="100 题"
        icon="i-lucide-book-open"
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
