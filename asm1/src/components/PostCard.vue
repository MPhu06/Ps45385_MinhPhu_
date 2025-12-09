<template>
  <div class="card h-100">
    <img src="https://picsum.photos/400/200" class="card-img-top" />
    <div class="card-body">
      <h5 class="card-title">{{ title }}</h5>
      <p class="card-text">{{ excerpt }}</p>
      <router-link :to="`/posts/${id}`" class="btn btn-sm btn-outline-primary">Xem chi tiết</router-link>
    </div>
  </div>
</template>

<script setup>
defineProps({ id: Number, title: String, excerpt: String });
</script>
