<script setup lang="ts">
import site from '#content-data/site.json'
import {
  ENGLISH_HUB_DESCRIPTION,
  ENGLISH_HUB_PATH,
  ENGLISH_HUB_TITLE,
  ENGLISH_PAGES,
  isEnglishPath
} from '~/utils/englishCatalog'

type SearchItem = {
  id: number | string
  title: string
  url: string
  summary: string
  categories: string[]
  tags: string[]
  score: number
}

type SearchSource = Omit<SearchItem, 'score'>

const open = ref(false)
const query = ref('')
const inputRef = ref<any>(null)
const isMac = process.client ? /Mac|iPhone|iPad|iPod/.test(navigator.platform) : false
const route = useRoute()
const isEnglish = computed(() => isEnglishPath(route.path))

const posts = site.posts as Array<{
  id: number | string
  title: string
  url: string
  summary?: string
  categories?: string[]
  tags?: string[]
}>

const englishSources: SearchSource[] = [
  {
    id: 'en-hub',
    title: ENGLISH_HUB_TITLE,
    url: ENGLISH_HUB_PATH,
    summary: ENGLISH_HUB_DESCRIPTION,
    categories: ['English hub'],
    tags: ['Start here']
  },
  ...ENGLISH_PAGES.map(item => ({
    id: item.path,
    title: item.title,
    url: item.path,
    summary: item.summary,
    categories: [item.groupTitle],
    tags: ['English']
  }))
]

const searchSources = computed<SearchSource[]>(() => isEnglish.value
  ? englishSources
  : posts.map(post => ({
      id: post.id,
      title: post.title || '',
      url: post.url,
      summary: post.summary || '',
      categories: post.categories || [],
      tags: post.tags || []
    })))

const normalize = (value: string) => value.toLowerCase().trim()
const matches = (value: string, needle: string) => normalize(value).includes(needle)

const results = computed<SearchItem[]>(() => {
  const needle = normalize(query.value)

  if (!needle)
    return []

  return searchSources.value
    .map((source) => {
      const { title, summary, categories, tags } = source
      let score = 0

      if (matches(title, needle)) score += 8
      if (matches(summary, needle)) score += 5
      if (categories.some(item => matches(item, needle))) score += 3
      if (tags.some(item => matches(item, needle))) score += 2

      if (!score)
        return null

      return { id: source.id, title, url: source.url, summary, categories, tags, score }
    })
    .filter((item): item is SearchItem => Boolean(item))
    .sort((left, right) => right.score - left.score
      || left.title.localeCompare(right.title, isEnglish.value ? 'en' : 'zh-Hans-CN'))
    .slice(0, 8)
})

const hasResults = computed(() => results.value.length > 0)

const focusInput = async () => {
  await nextTick()
  inputRef.value?.inputRef?.focus()
}

const openSearch = async () => {
  open.value = true
  await focusInput()
}

const closeSearch = () => {
  open.value = false
  query.value = ''
}

const toggleSearch = () => {
  if (open.value)
    closeSearch()
  else
    openSearch()
}

const handleShortcut = (event: KeyboardEvent) => {
  if ((isMac ? event.metaKey : event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    toggleSearch()
  }

  if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    closeSearch()
  }
}

watch(open, async (value) => {
  if (value) {
    await focusInput()
    return
  }

  query.value = ''
})

watch(() => route.path, () => {
  if (open.value) closeSearch()
})

onMounted(() => window.addEventListener('keydown', handleShortcut))
onBeforeUnmount(() => window.removeEventListener('keydown', handleShortcut))
</script>

<template>
  <div>
    <UButton
      color="neutral"
      variant="ghost"
      icon="i-lucide-search"
      :aria-label="isEnglish ? 'Search tutorials and tools' : '搜索文章'"
      class="app-search-trigger"
      @click="toggleSearch"
    >
      <span class="hidden xl:inline">{{ isEnglish ? 'Search' : '搜索' }}</span>
      <UKbd value="K" class="ml-2 hidden xl:inline-flex" />
    </UButton>

    <UModal v-model:open="open" :ui="{ content: 'app-search-modal' }">
      <template #content="{ close }">
        <UCard class="app-search-panel">
          <template #header>
            <div class="flex items-start justify-between gap-3">
              <div>
                <h2 class="text-base font-semibold text-(--ui-text-highlighted)">
                  {{ isEnglish ? 'Search the English site' : '全站搜索' }}
                </h2>
                <p class="mt-1 text-sm text-(--ui-text-muted)">
                  {{ isEnglish ? 'Search tutorials, references and live tools' : '搜索标题、摘要、分类和标签' }}
                </p>
              </div>
              <UButton
                color="neutral"
                variant="ghost"
                icon="i-lucide-x"
                :aria-label="isEnglish ? 'Close search' : '关闭搜索'"
                @click="() => { closeSearch(); close() }"
              />
            </div>
          </template>

          <UInput
            ref="inputRef"
            v-model="query"
            icon="i-lucide-search"
            size="xl"
            :placeholder="isEnglish ? 'Try “square”, “colors” or “cheat sheet”' : '输入关键词，例如 海龟绘图'"
            :aria-label="isEnglish ? 'Search Python turtle tutorials and tools' : '搜索文章'"
            autocomplete="off"
            autofocus
          />

          <div class="mt-5 space-y-3">
            <template v-if="query.trim()">
              <p class="text-sm text-(--ui-text-muted)">
                <span v-if="hasResults">
                  {{ isEnglish ? `${results.length} results` : `找到 ${results.length} 条结果` }}
                </span>
                <span v-else>
                  {{ isEnglish ? 'No matching pages' : '没有找到匹配的文章' }}
                </span>
              </p>

              <div v-if="hasResults" class="space-y-2">
                <UButton
                  v-for="item in results"
                  :key="item.id"
                  :to="item.url"
                  block
                  color="neutral"
                  variant="soft"
                  class="app-search-result"
                  @click="() => { closeSearch(); close() }"
                >
                  <div class="flex min-w-0 flex-1 flex-col items-start gap-1 text-left">
                    <div class="flex w-full items-center justify-between gap-3">
                      <span class="truncate font-medium">{{ item.title }}</span>
                      <UIcon name="i-lucide-arrow-right" class="size-4 shrink-0 text-(--ui-text-dimmed)" />
                    </div>
                    <p class="line-clamp-2 text-sm text-(--ui-text-muted)">{{ item.summary }}</p>
                    <div class="flex flex-wrap gap-1.5 pt-1">
                      <UBadge v-for="category in item.categories.slice(0, 2)" :key="`${item.id}-c-${category}`" color="neutral" variant="subtle" size="sm">{{ category }}</UBadge>
                      <UBadge v-for="tag in item.tags.slice(0, 2)" :key="`${item.id}-t-${tag}`" color="primary" variant="subtle" size="sm">{{ tag }}</UBadge>
                    </div>
                  </div>
                </UButton>
              </div>
            </template>

            <div v-else class="rounded-2xl border border-dashed border-(--ui-border) px-4 py-6 text-sm text-(--ui-text-muted)">
              {{ isEnglish ? 'Type to search Python turtle tutorials, references and tools.' : '输入关键词后即可搜索文章。' }}
            </div>
          </div>
        </UCard>
      </template>
    </UModal>
  </div>
</template>
