<template>
  <div>
    <h2>Danh sách bài viết</h2>
    <div
      v-for="(post, index) in posts"
      :key="index"
      class="p-3 mb-3 border rounded"
      :class="{ 'border-primary': post.title.length > 20 }"
      :style="{ backgroundColor: post.backgroundColor, color: post.textColor }"
    >
      <h3 class="text-success">{{ post.title }}</h3>
      <h5 class="text-muted">Tác giả: {{ post.author }}</h5>
      <p>{{ post.content }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  posts: {
    type: Array,
    required: true
  }
})
</script>
