<!-- src/views/Home.vue -->
<template>
  <div class="text-center">
    <h1 class="mb-3">Trang Blog</h1>
    <p class="lead text-muted">
      Đây là khung ứng dụng quản lý blog với Vue + Bootstrap + Vue Router.
    </p>
    <div class="d-flex justify-content-center gap-2 mt-4">
      <router-link to="/posts" class="btn btn-primary">Xem bài viết</router-link>
      <router-link to="/posts/new" class="btn btn-outline-primary">Đăng bài</router-link>
    </div>
  </div>
</template>
