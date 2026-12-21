import { createContentLoader } from 'vitepress'

// Pull a plain-text summary from the first real paragraph after the H1,
// unless the post sets `description` in its frontmatter.
function excerptOf(src = '') {
  const body = src.replace(/^---[\s\S]*?\n---\n/, '')
  const blocks = body.split(/\n\s*\n/)
  for (const block of blocks) {
    const text = block.trim()
    if (!text || /^(#|:::|```|\||>|-|\*|\d+\.|<)/.test(text)) continue
    const plain = text
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/[*_`]/g, '')
      .replace(/\s+/g, ' ')
    return plain.length > 110 ? plain.slice(0, 110) + '…' : plain
  }
  return ''
}

export default createContentLoader('posts/*/index.md', {
  includeSrc: true,
  transform(rawData) {
    return rawData
      .map(({ url, frontmatter, src }) => ({
        title: frontmatter.title || '',
        url,
        date: frontmatter.date || '',
        category: frontmatter.category || '',
        tags: frontmatter.tags || [],
        description: frontmatter.description || excerptOf(src),
      }))
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }
})
