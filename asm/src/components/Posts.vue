<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h3>Danh sách bài viết</h3>
      <router-link to="/posts/new" class="btn btn-primary">Đăng bài mới</router-link>
    </div>

    <div class="row g-3">
      <div v-for="p in placeholders" :key="p.id" class="col-md-6 col-lg-4">
        <PostCard
          :id="p.id"
          :title="p.title"
          :excerpt="p.excerpt"
          @edit="onEdit"
          @delete="onDelete"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import PostCard from './PostCard.vue';

const placeholders = [
  { id: 1, title: 'Bài viết 1', excerpt: 'Mô tả ngắn cho bài 1...' },
  { id: 2, title: 'Bài viết 2', excerpt: 'Mô tả ngắn cho bài 2...' },
  { id: 3, title: 'Bài viết 3', excerpt: 'Mô tả ngắn cho bài 3...' },
];

function onEdit(id) {
  alert(`Sửa bài viết ${id} (mock)`);
}
function onDelete(id) {
  alert(`Xóa bài viết ${id} (mock)`);
}
</script>
