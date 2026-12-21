<script setup>
import { useData, withBase } from 'vitepress'
import { computed } from 'vue'
import { formatDate } from './utils.js'

const { frontmatter } = useData()

const tags = computed(() => frontmatter.value.tags || [])
const date = computed(() => formatDate(frontmatter.value.date))
const category = computed(() => frontmatter.value.category || '')
const show = computed(() => date.value || category.value || tags.value.length)

const categorySlug = {
  建站: 'building', AI: 'ai', 后端: 'backend', 学习: 'learning', 游戏: 'games',
}
const categoryUrl = computed(() =>
  categorySlug[category.value] ? withBase(`/categories/${categorySlug[category.value]}`) : ''
)
</script>

<template>
  <div v-if="show" class="article-meta">
    <a v-if="category && categoryUrl" class="meta-category" :href="categoryUrl">{{ category }}</a>
    <span v-else-if="category" class="meta-category">{{ category }}</span>
    <span v-if="category && date" class="dot">·</span>
    <time v-if="date">{{ date }}</time>
    <template v-if="tags.length">
      <span class="dot">·</span>
      <a
        v-for="tag in tags"
        :key="tag"
        :href="withBase(`/tags?tag=${encodeURIComponent(tag)}`)"
        class="meta-tag"
      >#{{ tag }}</a>
    </template>
  </div>
</template>

<style scoped>
.article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 10px;
  margin: -8px 0 32px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-base);
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--vp-c-text-3);
}

.article-meta a {
  text-decoration: none;
  border: none;
  padding: 0;
}

.meta-category {
  color: var(--vp-c-brand-1) !important;
  font-weight: 600;
}

.dot {
  opacity: 0.6;
}

.meta-tag {
  color: var(--vp-c-text-3) !important;
  transition: color 0.2s ease;
}

.meta-tag:hover {
  color: var(--vp-c-brand-1) !important;
}
</style>
