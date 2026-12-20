const PROBLEM_URL_PATTERN = /^\/turtle100-(\d+)\/$/

const HUB_LINKS = {
  circle: {
    to: '/draw-circle/',
    title: '圆和圆弧绘制总结',
    description: '查看 circle()、半圆、圆弧与组合图形的完整讲解。',
    icon: 'i-lucide-book-open'
  },
  polygon: {
    to: '/draw-polygon/',
    title: '正多边形绘制总结',
    description: '理解重复边长、转角与循环之间的关系。',
    icon: 'i-lucide-book-open'
  },
  star: {
    to: '/draw-multi-angle-star/',
    title: '多角星绘制总结',
    description: '对比五角星、六角星和空心星的角度与走线。',
    icon: 'i-lucide-book-open'
  },
  category: {
    to: '/category/turtle100/',
    title: '海龟绘图 100 题目录',
    description: '按题号查找全部题解、代码与运行示例。',
    icon: 'i-lucide-list-tree'
  },
  index: {
    to: '/turtle-index/',
    title: 'Turtle 常用方法索引',
    description: '查 forward、circle、pencolor 等方法的用法和示例。',
    icon: 'i-lucide-list-tree'
  }
}

// Topic order also acts as a priority when a problem belongs to several groups.
// The hubs point to existing, indexable summary pages.
const TOPIC_DEFINITIONS = [
  { key: 'star', label: '多角星', pattern: /五角星|六角星|九角星|多角星|角星|空星/, hub: 'star' },
  { key: 'circle', label: '圆形与圆弧', pattern: /圆|弧/, hub: 'circle' },
  { key: 'spiral', label: '螺旋', pattern: /螺旋/ },
  { key: 'leaf', label: '叶片曲线', pattern: /叶子|叶片|枝叶/, hub: 'circle' },
  { key: 'flower', label: '花朵', pattern: /花|莲/, hub: 'circle' },
  { key: 'fan', label: '扇子', pattern: /扇子/, hub: 'circle' },
  { key: 'windmill', label: '风车', pattern: /风车/, hub: 'polygon' },
  { key: 'square', label: '正方形', pattern: /正方形|田字/, hub: 'polygon' },
  { key: 'triangle', label: '三角形', pattern: /三角形/, hub: 'polygon' },
  { key: 'rectangle', label: '长方形', pattern: /长方形|矩形/, hub: 'polygon' },
  { key: 'diamond', label: '菱形', pattern: /菱形/, hub: 'polygon' },
  { key: 'pentagon', label: '五边形', pattern: /五边形/, hub: 'polygon' },
  { key: 'hexagon', label: '六边形', pattern: /六边形/, hub: 'polygon' },
  { key: 'polygon', label: '多边形与梯形', pattern: /多边形|多角形|梯形|平行四边形/, hub: 'polygon' },
  { key: 'cross', label: '十字形', pattern: /十字/ },
  { key: 'line', label: '直线与线段', pattern: /直线|线段|斜线|虚线|折线|方波/ },
  { key: 'curve', label: '曲线', pattern: /曲线/, hub: 'circle' },
  { key: 'flag', label: '旗子', pattern: /旗子/ },
  { key: 'staircase', label: '楼梯', pattern: /楼梯/ },
  { key: 'umbrella', label: '雨伞', pattern: /伞/ },
  { key: 'rocket', label: '火箭', pattern: /火箭/ },
  { key: 'butterfly', label: '蝴蝶', pattern: /蝴蝶/ }
]

export function problemNumberFromUrl(url) {
  const match = String(url || '').match(PROBLEM_URL_PATTERN)
  return match ? Number(match[1]) : null
}

function toCard(post, description, icon) {
  return {
    title: post.title,
    description,
    to: post.url,
    icon
  }
}

/**
 * Problem pages follow their exercise numbers. Other posts keep the original
 * chronological site.posts ordering so their surrounding links do not change.
 */
export function buildSurroundingPosts(currentPost, sitePosts, homePosts) {
  if (!currentPost?.url) return []

  const currentNumber = problemNumberFromUrl(currentPost.url)
  if (currentNumber !== null) {
    const orderedProblems = [...homePosts]
      .filter((post) => problemNumberFromUrl(post.url) !== null)
      .sort((left, right) => problemNumberFromUrl(left.url) - problemNumberFromUrl(right.url))
    const index = orderedProblems.findIndex((post) => post.url === currentPost.url)
    if (index < 0) return []

    const links = []
    const previousPost = orderedProblems[index - 1]
    const nextPost = orderedProblems[index + 1]

    if (previousPost) links.push(toCard(previousPost, '上一篇', 'i-lucide-arrow-left'))
    if (nextPost) links.push(toCard(nextPost, '下一篇', 'i-lucide-arrow-right'))
    return links
  }

  const index = sitePosts.findIndex((post) => post.url === currentPost.url)
  if (index < 0) return []

  const links = []
  const previousPost = sitePosts[index + 1]
  const nextPost = sitePosts[index - 1]

  if (previousPost) links.push(toCard(previousPost, '上一篇', 'i-lucide-arrow-left'))
  if (nextPost) links.push(toCard(nextPost, '下一篇', 'i-lucide-arrow-right'))
  return links
}

function extractProblemTopics(post) {
  const title = String(post?.title || '')
  return TOPIC_DEFINITIONS.filter((topic) => topic.pattern.test(title))
}

function selectHubLinks(topics) {
  const hubKeys = []

  for (const topic of topics) {
    if (topic.hub && !hubKeys.includes(topic.hub)) hubKeys.push(topic.hub)
    if (hubKeys.length >= 2) break
  }

  if (!hubKeys.length) hubKeys.push('category')
  if (!hubKeys.includes('index')) hubKeys.push('index')

  return hubKeys.map((key) => ({ ...HUB_LINKS[key] }))
}

function selectRelatedProblems(currentPost, currentNumber, problems, currentTopics) {
  if (!currentTopics.length) return []

  const topicCounts = new Map()
  const candidates = problems.map((post) => {
    const number = problemNumberFromUrl(post.url)
    const topics = extractProblemTopics(post)
    for (const topic of topics) {
      topicCounts.set(topic.key, (topicCounts.get(topic.key) || 0) + 1)
    }
    return { post, number, topics }
  })

  const currentKeys = new Set(currentTopics.map((topic) => topic.key))

  return candidates
    // Sequential neighbours already appear in the surrounding-post cards.
    .filter(({ number }) => number !== null && Math.abs(number - currentNumber) > 1)
    .map((candidate) => {
      const sharedTopics = candidate.topics.filter((topic) => currentKeys.has(topic.key))
      if (!sharedTopics.length) return null

      const score = sharedTopics.reduce((total, topic) => {
        const frequency = topicCounts.get(topic.key) || 1
        return total + 100 / frequency
      }, 0) + sharedTopics.length * 10

      return { ...candidate, sharedTopics, score }
    })
    .filter(Boolean)
    .sort((left, right) => (
      right.score - left.score
      || Math.abs(left.number - currentNumber) - Math.abs(right.number - currentNumber)
      || left.number - right.number
    ))
    .slice(0, 3)
    .map(({ post, number, sharedTopics }) => ({
      title: post.title,
      description: `第 ${number} 题 · 共同主题：${sharedTopics.map((topic) => topic.label).join('、')}`,
      to: post.url,
      icon: 'i-lucide-list-tree'
    }))
}

function extractBodyInternalLinks(post) {
  const links = new Set()
  const html = String(post?.content || '')
  const anchorPattern = /<a\b[^>]*\bhref=["'](\/[^"'#?]*)["']/gi
  let match

  while ((match = anchorPattern.exec(html)) !== null) {
    links.add(match[1])
  }

  return links
}

/**
 * Build crawlable, topic-related links for Chinese exercise pages only.
 * Every target is checked against the generated route list.
 */
export function buildProblemLearningLinks(currentPost, problems, availableRoutes) {
  const currentNumber = problemNumberFromUrl(currentPost?.url)
  if (currentNumber === null) return { hubLinks: [], relatedProblems: [] }

  const routeSet = new Set(availableRoutes || [])
  const bodyLinks = extractBodyInternalLinks(currentPost)
  const topics = extractProblemTopics(currentPost)
  const hubLinks = selectHubLinks(topics).filter((link) => (
    routeSet.has(link.to) && !bodyLinks.has(link.to)
  ))
  const relatedProblems = selectRelatedProblems(
    currentPost,
    currentNumber,
    (problems || []).filter((post) => routeSet.has(post.url)),
    topics
  ).filter((link) => (
    link.to !== currentPost.url
    && routeSet.has(link.to)
    && !bodyLinks.has(link.to)
  ))

  return { hubLinks, relatedProblems }
}
