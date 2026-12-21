<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { data as posts } from '../../tags.data.mjs'
import PostCard from './PostCard.vue'

const activeTag = ref('')

function getTagFromUrl() {
  return new URLSearchParams(window.location.search).get('tag') || ''
}

function syncFromUrl() {
  activeTag.value = getTagFromUrl()
}

onMounted(() => {
  syncFromUrl()
  window.addEventListener('popstate', syncFromUrl)
})

onUnmounted(() => {
  window.removeEventListener('popstate', syncFromUrl)
})

const allTags = computed(() => {
  const tagMap = {}
  posts.forEach(post => {
    post.tags.forEach(tag => {
      tagMap[tag] = (tagMap[tag] || 0) + 1
    })
  })
  return Object.entries(tagMap)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }))
})

const filteredPosts = computed(() => {
  if (!activeTag.value) return posts
  return posts.filter(p => p.tags.includes(activeTag.value))
})

function selectTag(tag) {
  if (activeTag.value === tag) {
    activeTag.value = ''
    history.pushState(null, '', window.location.pathname)
  } else {
    activeTag.value = tag
    history.pushState(null, '', `?tag=${encodeURIComponent(tag)}`)
  }
}
</script>

<template>
  <div class="tag-page">
    <header class="tag-header">
      <h1 class="tag-title">标签</h1>
      <p class="tag-desc" v-if="!activeTag">共 {{ allTags.length }} 个标签，{{ posts.length }} 篇文章</p>
      <p class="tag-desc" v-else>
        「{{ activeTag }}」下共 {{ filteredPosts.length }} 篇文章
        <button class="tag-clear" @click="selectTag(activeTag)">查看全部</button>
      </p>
    </header>

    <div class="tag-cloud">
      <button
        v-for="tag in allTags"
        :key="tag.name"
        :class="['tag-pill', { active: activeTag === tag.name }]"
        @click="selectTag(tag.name)"
      >
        #{{ tag.name }}<sup class="tag-count">{{ tag.count }}</sup>
      </button>
    </div>

    <div class="tag-posts">
      <PostCard
        v-for="post in filteredPosts"
        :key="post.url"
        :post="post"
        :active-tag="activeTag"
        :show-desc="false"
      />
    </div>

    <p v-if="filteredPosts.length === 0 && allTags.length > 0" class="tag-empty">
      暂无匹配的文章
    </p>
  </div>
</template>

<style scoped>
.tag-page {
  max-width: 720px;
  margin: 0 auto;
  padding: 56px 24px 96px;
}

.tag-header {
  margin-bottom: 28px;
}

.tag-title {
  font-family: var(--z-font-heading);
  font-weight: 800;
  font-size: 2rem;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
  margin: 0 0 8px;
}

.tag-desc {
  font-size: 0.9rem;
  color: var(--vp-c-text-3);
  margin: 0;
}

.tag-clear {
  margin-left: 8px;
  color: var(--vp-c-brand-1);
  font-size: 0.88rem;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 10px;
  padding-bottom: 28px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.tag-pill {
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
  border: 1px solid var(--z-card-border);
  cursor: pointer;
  transition: color 0.2s ease, background 0.2s ease, border-color 0.2s ease;
}

.tag-pill:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--z-card-border-hover);
}

.tag-pill.active {
  background: var(--vp-c-text-1);
  border-color: var(--vp-c-text-1);
  color: var(--vp-c-bg);
}

.tag-count {
  margin-left: 3px;
  font-size: 0.68rem;
  opacity: 0.7;
}

.tag-posts {
  margin-top: 16px;
}

.tag-empty {
  text-align: center;
  padding: 48px 0;
  color: var(--vp-c-text-3);
}

@media (max-width: 768px) {
  .tag-page {
    padding: 32px 16px 64px;
  }

  .tag-title {
    font-size: 1.6rem;
  }
}
</style>
