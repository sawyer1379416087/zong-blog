<script setup>
import { useData, withBase } from 'vitepress'
import { computed } from 'vue'
import { formatDate, categoryColor, categorySlug } from './utils.js'

const { frontmatter } = useData()

const tags = computed(() => frontmatter.value.tags || [])
const date = computed(() => formatDate(frontmatter.value.date))
const category = computed(() => frontmatter.value.category || '')
const show = computed(() => date.value || category.value || tags.value.length)

const categoryUrl = computed(() => {
  const slug = categorySlug(category.value)
  return slug ? withBase(`/categories/${slug}`) : ''
})
</script>

<template>
  <div v-if="show" class="article-meta">
    <component
      :is="categoryUrl ? 'a' : 'span'"
      v-if="category"
      class="meta-category"
      :href="categoryUrl || undefined"
      :style="{ '--cat': categoryColor(category) }"
    >{{ category }}</component>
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
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px !important;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--cat) !important;
  background: color-mix(in srgb, var(--cat) 10%, transparent);
}

.meta-category::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--cat);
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
