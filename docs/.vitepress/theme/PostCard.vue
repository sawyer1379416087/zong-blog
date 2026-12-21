<script setup>
import { withBase } from 'vitepress'
import { formatDate } from './utils.js'

defineProps({
  post: { type: Object, required: true },
  activeTag: { type: String, default: '' },
  showDesc: { type: Boolean, default: true },
})
</script>

<template>
  <article class="post-card">
    <a class="post-link" :href="withBase(post.url)">
      <h3 class="post-title">{{ post.title }}</h3>
      <p v-if="showDesc && post.description" class="post-desc">{{ post.description }}</p>
    </a>
    <div class="post-meta">
      <span v-if="post.category" class="post-category">{{ post.category }}</span>
      <span v-if="post.category && post.date" class="dot">·</span>
      <time v-if="post.date">{{ formatDate(post.date) }}</time>
      <template v-if="post.tags.length">
        <span class="dot">·</span>
        <a
          v-for="t in post.tags"
          :key="t"
          :href="withBase(`/tags?tag=${encodeURIComponent(t)}`)"
          :class="['post-tag', { active: t === activeTag }]"
        >#{{ t }}</a>
      </template>
    </div>
  </article>
</template>

<style scoped>
.post-card {
  padding: 22px 0;
  border-bottom: 1px solid var(--vp-c-divider);
}

.post-card:first-child {
  padding-top: 4px;
}

.post-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

.post-title {
  margin: 0 0 8px;
  font-family: var(--z-font-heading);
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.5;
  color: var(--vp-c-text-1);
  transition: color 0.2s ease;
}

.post-link:hover .post-title {
  color: var(--vp-c-brand-1);
}

.post-desc {
  margin: 0 0 10px;
  font-size: 0.92rem;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.post-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
}

.post-category {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.dot {
  opacity: 0.6;
}

.post-tag {
  color: var(--vp-c-text-3);
  text-decoration: none;
  transition: color 0.2s ease;
}

.post-tag:hover,
.post-tag.active {
  color: var(--vp-c-brand-1);
}
</style>
