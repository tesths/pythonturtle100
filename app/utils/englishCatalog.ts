export type EnglishGroupId = 'shapes' | 'patterns' | 'seasonal' | 'tools'

export type EnglishPageLink = {
  path: string
  title: string
  shortTitle: string
  summary: string
}

export type EnglishGroup = {
  id: EnglishGroupId
  title: string
  eyebrow: string
  description: string
  items: EnglishPageLink[]
}

export type EnglishPage = EnglishPageLink & {
  group: EnglishGroupId
  groupTitle: string
}

export const ENGLISH_HUB_PATH = '/en/'
export const ENGLISH_SITE_NAME = 'Python Turtle 100'
export const ENGLISH_SITE_SUBTITLE = 'Learn Python turtle by drawing'
export const ENGLISH_HUB_TITLE = 'Python Turtle Tutorials, Code & Live Tools'
export const ENGLISH_HUB_DESCRIPTION = 'Explore Python Turtle tutorials, runnable code examples, a live command cheat sheet, color reference, and browser tools. Every demo runs in your browser.'

export const ENGLISH_GROUPS: EnglishGroup[] = [
  {
    id: 'shapes',
    title: 'Shapes & Angles',
    eyebrow: 'Start with the basics',
    description: 'Draw classic shapes with short loops, then inspect every turn angle and run the code.',
    items: [
      {
        path: '/en/python-turtle-square/',
        title: 'How to Draw a Square in Python Turtle',
        shortTitle: 'Square',
        summary: 'Four equal sides with a 90° turn after each one, shown both step by step and as a loop.'
      },
      {
        path: '/en/python-turtle-triangle/',
        title: 'How to Draw a Triangle in Python Turtle',
        shortTitle: 'Triangle',
        summary: 'An equilateral triangle made from three equal sides and 120° exterior turns.'
      },
      {
        path: '/en/python-turtle-pentagon/',
        title: 'How to Draw a Pentagon in Python Turtle',
        shortTitle: 'Pentagon',
        summary: 'A regular five-sided shape with 72° turns and a compact repeat loop.'
      },
      {
        path: '/en/python-turtle-hexagon/',
        title: 'How to Draw a Hexagon in Python Turtle',
        shortTitle: 'Hexagon',
        summary: 'Six equal sides with 60° turns, using the full turn of 360° to set the angle.'
      },
      {
        path: '/en/python-turtle-rectangle/',
        title: 'How to Draw a Rectangle in Python Turtle',
        shortTitle: 'Rectangle',
        summary: 'Combine long and short sides with right-angle turns to close a rectangle.'
      },
      {
        path: '/en/python-turtle-cross/',
        title: 'How to Draw a Cross (Plus Sign) in Python Turtle',
        shortTitle: 'Cross',
        summary: 'Four equal arms drawn from the same centre and separated by 90° turns.'
      },
      {
        path: '/en/python-turtle-star/',
        title: 'How to Draw a Star in Python Turtle',
        shortTitle: 'Five-pointed star',
        summary: 'A five-pointed star built from five equal lines and 144° turns.'
      },
      {
        path: '/en/python-turtle-six-point-star/',
        title: 'How to Draw a Six-Pointed Star (Hexagram) in Python Turtle',
        shortTitle: 'Six-pointed star',
        summary: 'A hexagram formed by repeating one pointed spike and alternating its direction.'
      },
      {
        path: '/en/python-turtle-circle/',
        title: 'How to Draw a Circle in Python Turtle',
        shortTitle: 'Circle',
        summary: 'Compare the built-in circle() method with hundreds of tiny forward steps and turns.'
      }
    ]
  },
  {
    id: 'patterns',
    title: 'Patterns & Loops',
    eyebrow: 'Build with repetition',
    description: 'Turn short drawing actions into spirals, rings, fans and repeating patterns.',
    items: [
      {
        path: '/en/python-turtle-spiral/',
        title: 'How to Draw a Spiral in Python Turtle',
        shortTitle: 'Spiral',
        summary: 'Grow the radius on every step so a series of arcs winds outward into a spiral.'
      },
      {
        path: '/en/python-turtle-spiral-square/',
        title: 'How to Draw a Spiral Square in Python Turtle',
        shortTitle: 'Spiral square',
        summary: 'Draw a square-like path whose side length grows by 10 on every pass.'
      },
      {
        path: '/en/python-turtle-concentric-circles/',
        title: 'How to Draw Concentric Circles in Python Turtle',
        shortTitle: 'Concentric circles',
        summary: 'Keep five increasing circles centred on the same point with a small alignment step.'
      },
      {
        path: '/en/python-turtle-staircase/',
        title: 'How to Draw a Staircase in Python Turtle',
        shortTitle: 'Staircase',
        summary: 'Repeat a short vertical and horizontal edge, turning 90° between every line.'
      },
      {
        path: '/en/python-turtle-fan/',
        title: 'How to Draw a Fan in Python Turtle',
        shortTitle: 'Fan',
        summary: 'Overlap nine repeated triangular blades while turning just 10° between each.'
      },
      {
        path: '/en/python-turtle-dotted-line/',
        title: 'How to Draw a Dotted Line in Python Turtle',
        shortTitle: 'Dotted line',
        summary: 'Alternate pen-down dashes and pen-up gaps to repeat a dotted or dashed line.'
      }
    ]
  },
  {
    id: 'seasonal',
    title: 'Seasonal & Themed Drawings',
    eyebrow: 'Practice with pictures',
    description: 'Combine shapes, arcs and loops to draw familiar seasonal and themed illustrations.',
    items: [
      {
        path: '/en/python-turtle-christmas-tree/',
        title: 'How to Draw a Christmas Tree in Python Turtle',
        shortTitle: 'Christmas tree',
        summary: 'Stack shrinking triangles, add a brown trunk and finish with a small gold star.'
      },
      {
        path: '/en/python-turtle-snowflake/',
        title: 'How to Draw a Snowflake in Python Turtle',
        shortTitle: 'Snowflake',
        summary: 'Describe one symmetrical arm, then repeat it six times around a centre.'
      },
      {
        path: '/en/python-turtle-snowman/',
        title: 'How to Draw a Snowman in Python Turtle',
        shortTitle: 'Snowman',
        summary: 'Build a winter figure from circles and simple repeated turtle moves.'
      },
      {
        path: '/en/python-turtle-pumpkin/',
        title: 'How to Draw a Pumpkin in Python Turtle',
        shortTitle: 'Pumpkin',
        summary: 'Fill an orange circle, add curved ribs and finish with a small green stem.'
      },
      {
        path: '/en/python-turtle-heart/',
        title: 'How to Draw a Heart in Python Turtle',
        shortTitle: 'Heart',
        summary: 'Form two rounded lobes with arcs and close the point with two straight runs.'
      },
      {
        path: '/en/python-turtle-branch/',
        title: 'How to Draw a Branch (Leaf Sprig) in Python Turtle',
        shortTitle: 'Branch',
        summary: 'Draw one forked branch with a reusable function, then arrange six around a centre.'
      },
      {
        path: '/en/python-turtle-butterfly/',
        title: 'How to Draw a Butterfly in Python Turtle',
        shortTitle: 'Butterfly',
        summary: 'Repeat growing triangles for mirrored wings, then add a body and two antennae.'
      },
      {
        path: '/en/python-turtle-flower/',
        title: 'Python Turtle Flower Code to Copy, Run and Customize',
        shortTitle: 'Flower',
        summary: 'Choose the petal count, size and color, then copy the code for your flower.'
      },
      {
        path: '/en/python-turtle-rocket/',
        title: 'How to Draw a Rocket in Python Turtle',
        shortTitle: 'Rocket',
        summary: 'Assemble the body, pointed tip and two fins from straight moves and fixed turns.'
      },
      {
        path: '/en/python-turtle-umbrella/',
        title: 'How to Draw an Umbrella in Python Turtle',
        shortTitle: 'Umbrella',
        summary: 'Join arcs of different radii into a canopy, then add a straight handle and hook.'
      }
    ]
  },
  {
    id: 'tools',
    title: 'References & Live Tools',
    eyebrow: 'Look it up or run it now',
    description: 'Use the color chart, command cheat sheet and browser tools while you write your own turtle programs.',
    items: [
      {
        path: '/en/python-turtle-colors/',
        title: 'Python Turtle Colors: Full List with RGB & Hex Codes',
        shortTitle: 'Colors',
        summary: 'Search 151 color names with RGB and hex values, then copy ready-to-use snippets.'
      },
      {
        path: '/en/python-turtle-code/',
        title: 'Python Turtle Code to Copy and Paste — 16 Programs',
        shortTitle: 'Code gallery',
        summary: 'Copy 16 complete turtle programs and run each one directly in the browser.'
      },
      {
        path: '/en/python-turtle-cheatsheet/',
        title: 'Python Turtle Commands Cheat Sheet — Live Demos',
        shortTitle: 'Cheat sheet',
        summary: 'Scan 20 common turtle commands and edit a live mini demo for each.'
      },
      {
        path: '/en/python-turtle-image-to-code/',
        title: 'Image to Python Turtle Code Converter (Online)',
        shortTitle: 'Image to code',
        summary: 'Upload an image and turn it into runnable dot-matrix turtle code in your browser.'
      },
      {
        path: '/en/python-turtle-write/',
        title: 'Python Turtle Write Text on Screen — Size, Color & Align',
        shortTitle: 'Write text',
        summary: 'Learn how write() controls text, font, size, color and alignment.'
      },
      {
        path: '/en/python-turtle-speed/',
        title: 'Python Turtle Speed — Set It, Max It Out, Slow It Down',
        shortTitle: 'Speed',
        summary: 'Understand speed() values from 0 to 10 and named settings such as fastest and slow.'
      }
    ]
  }
]

export const ENGLISH_PAGES: EnglishPage[] = ENGLISH_GROUPS.flatMap(group =>
  group.items.map(item => ({
    ...item,
    group: group.id,
    groupTitle: group.title
  }))
)

export const EN_COUNTERPARTS: Record<number, string> = {
  3: 'square',
  4: 'triangle',
  25: 'star',
  22: 'circle',
  72: 'spiral',
  21: 'hexagon',
  20: 'pentagon',
  9: 'rectangle',
  80: 'rocket',
  8: 'cross',
  24: 'dotted-line',
  77: 'six-point-star',
  68: 'spiral-square',
  93: 'flower',
  92: 'butterfly',
  67: 'umbrella',
  34: 'staircase',
  79: 'branch',
  81: 'fan',
  73: 'concentric-circles'
}

const ENGLISH_TO_CHINESE: Record<string, string> = Object.fromEntries(
  Object.entries(EN_COUNTERPARTS).map(([number, slug]) => [
    `/en/python-turtle-${slug}/`,
    `/turtle100-${number}/`
  ])
)

export function normalizeRoutePath(path: string): string {
  if (!path || path === '/') return '/'
  const pathname = (String(path).split('#')[0] || '').split('?')[0] || ''
  return pathname.endsWith('/') ? pathname : `${pathname}/`
}

export function isEnglishPath(path: string): boolean {
  const pathname = normalizeRoutePath(path)
  return pathname === '/en/' || pathname.startsWith('/en/')
}

export function englishCounterpartForChinese(path: string): string {
  const match = normalizeRoutePath(path).match(/^\/turtle100-(\d+)\/$/)
  const slug = match ? EN_COUNTERPARTS[Number(match[1])] : undefined
  return slug ? `/en/python-turtle-${slug}/` : ENGLISH_HUB_PATH
}

export function chineseCounterpartForEnglish(path: string): string {
  return ENGLISH_TO_CHINESE[normalizeRoutePath(path)] || '/'
}
