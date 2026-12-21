<script setup>
import { computed } from 'vue'
import { data as posts } from '../../tags.data.mjs'
import PostCard from './PostCard.vue'

const props = defineProps({
  category: { type: String, default: '' },
  limit: { type: Number, default: 0 },
})

const list = computed(() => {
  const filtered = props.category ? posts.filter(p => p.category === props.category) : posts
  return props.limit ? filtered.slice(0, props.limit) : filtered
})
</script>

<template>
  <div class="post-list">
    <PostCard v-for="post in list" :key="post.url" :post="post" />
    <p v-if="!list.length" class="post-empty">还没有文章，正在写。</p>
  </div>
</template>

<style scoped>
.post-list {
  margin-top: 8px;
}

.post-empty {
  color: var(--vp-c-text-3);
  font-size: 0.92rem;
}
</style>
