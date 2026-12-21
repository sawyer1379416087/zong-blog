import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const docsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

// Category order and slugs; a category only shows up in nav/sidebar once it has posts.
const CATEGORIES = [
  { name: '建站', slug: 'building' },
  { name: 'AI', slug: 'ai' },
  { name: '后端', slug: 'backend' },
  { name: '学习', slug: 'learning' },
  { name: '游戏', slug: 'games' },
]

function readFrontmatter(file) {
  const src = fs.readFileSync(file, 'utf-8')
  const match = src.match(/^---\n([\s\S]*?)\n---/)
  if (!match) return {}
  const data = {}
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.+)$/)
    if (kv) data[kv[1]] = kv[2].trim().replace(/^['"]|['"]$/g, '')
  }
  return data
}

function loadPosts() {
  const postsDir = path.join(docsDir, 'posts')
  return fs.readdirSync(postsDir)
    .filter(dir => fs.existsSync(path.join(postsDir, dir, 'index.md')))
    .map(dir => {
      const fm = readFrontmatter(path.join(postsDir, dir, 'index.md'))
      return {
        text: fm.short || fm.title || dir,
        link: `/posts/${dir}/`,
        category: fm.category,
        date: fm.date || '',
      }
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))
}

const posts = loadPosts()
const activeCategories = CATEGORIES.filter(c => posts.some(p => p.category === c.name))
const categoryItems = activeCategories.map(c => ({ text: c.name, link: `/categories/${c.slug}` }))

// Put each post's meta line (category · date · tags) directly under its H1.
function articleMetaPlugin(md) {
  md.core.ruler.push('article_meta', state => {
    const idx = state.tokens.findIndex(t => t.type === 'heading_close' && t.tag === 'h1')
    if (idx === -1) return
    const token = new state.Token('html_block', '', 0)
    token.content = '<ArticleMeta />\n'
    state.tokens.splice(idx + 1, 0, token)
  })
}

export default {
  base: '/zong-blog/',
  lang: 'zh-CN',
  title: '粽 | 技术博客',
  description: '分享后端、AI、编程学习笔记和技术心得',
  lastUpdated: true,
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/zong-blog/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#FFFFFF' }],
    ['meta', { name: 'og:type', content: 'website' }],
  ],

  markdown: {
    lineNumbers: true,
    config: md => md.use(articleMetaPlugin),
  },

  themeConfig: {
    siteTitle: '粽的博客',

    nav: [
      { text: '首页', link: '/' },
      { text: '分类', items: categoryItems },
      { text: '标签', link: '/tags' },
    ],

    sidebar: {
      '/posts/': activeCategories.map(c => ({
        text: c.name,
        items: posts.filter(p => p.category === c.name).map(({ text, link }) => ({ text, link })),
      })),
      '/categories/': [
        { text: '文章分类', items: categoryItems },
      ],
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/sawyer1379416087' },
    ],

    footer: {
      message: '以墨为引 · 以码为笔',
      copyright: '© 2026 粽 · All rights reserved',
    },

    outline: {
      level: [2, 3],
      label: '本页目录',
    },

    lastUpdated: {
      text: '最后更新',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  },
}
