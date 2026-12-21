<script setup>
import { withBase } from 'vitepress'
import { formatDate, categoryColor } from './utils.js'

defineProps({
  post: { type: Object, required: true },
  activeTag: { type: String, default: '' },
  showDesc: { type: Boolean, default: true },
})
</script>

<template>
  <article class="post-card">
    <div class="post-top">
      <span
        v-if="post.category"
        class="post-category"
        :style="{ '--cat': categoryColor(post.category) }"
      >{{ post.category }}</span>
      <time v-if="post.date" class="post-date">{{ formatDate(post.date) }}</time>
    </div>
    <a class="post-link" :href="withBase(post.url)">
      <h3 class="post-title">{{ post.title }}</h3>
      <p v-if="showDesc && post.description" class="post-desc">{{ post.description }}</p>
    </a>
    <div v-if="post.tags.length" class="post-tags">
      <a
        v-for="t in post.tags"
        :key="t"
        :href="withBase(`/tags?tag=${encodeURIComponent(t)}`)"
        :class="['post-tag', { active: t === activeTag }]"
      >#{{ t }}</a>
    </div>
  </article>
</template>

<style scoped>
.post-card {
  position: relative;
  padding: 20px 22px;
  border: 1px solid var(--z-card-border);
  border-radius: 14px;
  background: var(--vp-c-bg);
  box-shadow: var(--z-card-shadow);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.post-card + .post-card {
  margin-top: 14px;
}

.post-card:hover {
  border-color: var(--z-card-border-hover);
  box-shadow: var(--z-card-shadow-hover);
  transform: translateY(-2px);
}

.post-top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 0.8rem;
}

.post-category {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px;
  border-radius: 999px;
  font-weight: 600;
  color: var(--cat);
  background: color-mix(in srgb, var(--cat) 10%, transparent);
}

.post-category::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--cat);
}

.post-date {
  color: var(--vp-c-text-3);
}

.post-link {
  display: block;
  text-decoration: none;
  color: inherit;
}

/* Make the whole card clickable while keeping tag links on top. */
.post-link::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.post-title {
  margin: 0 0 6px;
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
  transition: color 0.2s ease;
}

.post-card:hover .post-title {
  color: var(--vp-c-brand-1);
}

.post-desc {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.post-tags {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin-top: 12px;
  font-size: 0.8rem;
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

@media (prefers-reduced-motion: reduce) {
  .post-card:hover {
    transform: none;
  }
}
</style>
