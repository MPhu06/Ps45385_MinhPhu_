<!-- views/Posts.vue -->
<template>
  <div>
    <h3 class="mb-3">Danh sách bài viết</h3>
    <div class="row g-3">
      <div class="col-md-4" v-for="n in 3" :key="n">
        <div class="card h-100">
          <img src="https://picsum.photos/400/200?random={{n}}" class="card-img-top" />
          <div class="card-body">
            <h5 class="card-title">Bài viết {{ n }}</h5>
            <p class="card-text">Mô tả ngắn...</p>
            <router-link :to="`/posts/${n}`" class="btn btn-sm btn-outline-primary">
              Xem chi tiết
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
