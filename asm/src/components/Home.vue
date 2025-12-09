<template>
  <div class="text-center">
    <h1 class="mb-3">Trang blog</h1>
    <p class="lead text-muted">
      Khung ứng dụng quản lý blog với Vue + Bootstrap + Vue Router.
    </p>
    <div class="d-flex justify-content-center gap-2 mt-4">
      <router-link to="/posts" class="btn btn-primary">Xem bài viết</router-link>
      <router-link to="/posts/new" class="btn btn-outline-primary">Đăng bài</router-link>
    </div>
  </div>
</template>

<script setup>
// Khung đơn giản, không cần logic
</script>
