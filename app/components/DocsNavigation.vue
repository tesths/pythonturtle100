<script setup lang="ts">
import site from '#content-data/site.json'
import {
  ENGLISH_GROUPS,
  ENGLISH_HUB_PATH,
  isEnglishPath,
  normalizeRoutePath
} from '~/utils/englishCatalog'

const props = withDefaults(defineProps<{
  mobile?: boolean
}>(), {
  mobile: false
})

const route = useRoute()
const isEnglish = computed(() => isEnglishPath(route.path))

function normalize(path: string) {
  if (!path || path === '/') return '/'
  return path.endsWith('/') ? path : `${path}/`
}

const currentPath = computed(() => normalize(route.path))
const normalizedCurrentPath = computed(() => normalizeRoutePath(route.path))
const currentPost = computed(() => site.posts.find((post: any) => normalize(post.url) === currentPath.value))

const groupIcons: Record<string, string> = {
  shapes: 'i-lucide-shapes',
  patterns: 'i-lucide-repeat',
  seasonal: 'i-lucide-palette',
  tools: 'i-lucide-wrench'
}

const navigationLabels = computed(() => isEnglish.value
  ? {
      aria: 'English site navigation',
      primary: 'Explore',
      categories: 'Tutorial topics',
      index: 'Tools & references'
    }
  : {
      aria: '文档导航',
      primary: '开始',
      categories: '分类目录',
      index: '索引'
    })

const primaryItems = computed(() => isEnglish.value
  ? [
      {
        label: 'English hub',
        icon: 'i-lucide-house',
        to: ENGLISH_HUB_PATH,
        active: normalizedCurrentPath.value === ENGLISH_HUB_PATH
      },
      {
        label: 'Code gallery',
        icon: 'i-lucide-code',
        to: '/en/python-turtle-code/',
        active: normalizedCurrentPath.value === '/en/python-turtle-code/'
      },
      {
        label: 'Cheat sheet',
        icon: 'i-lucide-book-open',
        to: '/en/python-turtle-cheatsheet/',
        active: normalizedCurrentPath.value === '/en/python-turtle-cheatsheet/'
      }
    ]
  : [
      {
        label: '首页',
        icon: 'i-lucide-house',
        to: '/',
        active: currentPath.value === '/'
      },
      {
        label: '全部文章',
        icon: 'i-lucide-files',
        to: '/posts/',
        badge: String(site.posts.length),
        active: currentPath.value === '/posts/'
      }
    ])

const categoryItems = computed(() => {
  if (isEnglish.value) {
    return ENGLISH_GROUPS.map(group => ({
      label: group.title,
      icon: groupIcons[group.id] || 'i-lucide-folder',
      to: `${ENGLISH_HUB_PATH}#${group.id}`,
      badge: String(group.items.length),
      active: false
    }))
  }

  return site.categories.map((category: any) => ({
    label: category.name,
    icon: category.slug === 'turtle100' ? 'i-lucide-book-open' : 'i-lucide-folder',
    to: category.url,
    badge: String(category.count),
    active: currentPath.value === normalize(category.url)
      || Boolean(currentPost.value?.categories?.includes(category.name))
  }))
})

const indexItems = computed(() => isEnglish.value
  ? [
      {
        label: 'Colors',
        icon: 'i-lucide-palette',
        to: '/en/python-turtle-colors/',
        active: normalizedCurrentPath.value === '/en/python-turtle-colors/'
      },
      {
        label: 'Image to code',
        icon: 'i-lucide-image',
        to: '/en/python-turtle-image-to-code/',
        active: normalizedCurrentPath.value === '/en/python-turtle-image-to-code/'
      },
      {
        label: 'Write text',
        icon: 'i-lucide-type',
        to: '/en/python-turtle-write/',
        active: normalizedCurrentPath.value === '/en/python-turtle-write/'
      },
      {
        label: 'Speed',
        icon: 'i-lucide-gauge',
        to: '/en/python-turtle-speed/',
        active: normalizedCurrentPath.value === '/en/python-turtle-speed/'
      }
    ]
  : [
      {
        label: '文章归档',
        icon: 'i-lucide-archive',
        to: '/archives/',
        badge: String(site.archives.length),
        active: currentPath.value === '/archives/'
      },
      {
        label: '标签索引',
        icon: 'i-lucide-tags',
        to: '/tag/',
        badge: String(site.tags.length),
        active: currentPath.value.startsWith('/tag/')
      }
    ])

</script>

<template>
  <nav class="docs-navigation" :aria-label="navigationLabels.aria">
    <div class="docs-navigation-group">
      <p class="docs-navigation-label">{{ navigationLabels.primary }}</p>
      <UNavigationMenu
        :items="primaryItems"
        orientation="vertical"
        color="neutral"
        variant="link"
        highlight
        class="w-full"
      />
    </div>

    <div class="docs-navigation-group">
      <p class="docs-navigation-label">{{ navigationLabels.categories }}</p>
      <UNavigationMenu
        :items="categoryItems"
        orientation="vertical"
        color="neutral"
        variant="link"
        highlight
        class="w-full"
      />
    </div>

    <div class="docs-navigation-group">
      <p class="docs-navigation-label">{{ navigationLabels.index }}</p>
      <UNavigationMenu
        :items="indexItems"
        orientation="vertical"
        color="neutral"
        variant="link"
        highlight
        class="w-full"
      />
    </div>

  </nav>
</template>
