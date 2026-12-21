export function formatDate(raw) {
  if (!raw) return ''
  const d = new Date(raw)
  if (isNaN(d.getTime())) return String(raw)
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
}

// Each category gets its own hue for the small badge next to posts.
// Keep slugs in sync with CATEGORIES in .vitepress/config.js.
const CATEGORY_META = {
  建站: { slug: 'building', color: '#2563EB' },
  AI: { slug: 'ai', color: '#7C3AED' },
  后端: { slug: 'backend', color: '#059669' },
  学习: { slug: 'learning', color: '#D97706' },
  游戏: { slug: 'games', color: '#E11D48' },
}

export function categoryColor(name) {
  return CATEGORY_META[name]?.color || '#71717A'
}

export function categorySlug(name) {
  return CATEGORY_META[name]?.slug || ''
}
