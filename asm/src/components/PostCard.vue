<template>
  <div class="card h-100">
    <img
      src="https://picsum.photos/seed/post-{{id}}/800/300"
      class="card-img-top"
      alt="cover"
    />
    <div class="card-body">
      <h5 class="card-title">{{ title }}</h5>
      <p class="card-text text-muted">{{ excerpt }}</p>
      <div class="d-flex gap-2">
        <router-link :to="`/posts/${id}`" class="btn btn-sm btn-outline-primary">
          Xem chi tiết
        </router-link>
        <button class="btn btn-sm btn-outline-secondary" @click="$emit('edit', id)">
          Sửa
        </button>
        <button class="btn btn-sm btn-outline-danger" @click="$emit('delete', id)">
          Xóa
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  id: { type: [String, Number], required: true },
  title: { type: String, default: 'Tiêu đề bài viết' },
  excerpt: { type: String, default: 'Mô tả ngắn...' },
});
</script>
