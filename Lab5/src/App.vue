<template>
  <div class="container p-4">
    <SanPham @add-new-post="addNewPost" />
    <DSSanPham :posts="posts" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SanPham from './components/SanPham.vue'
import DSSanPham from './components/DSSanPham.vue'

const posts = ref([])

function addNewPost(post) {
  posts.value.push(post)
}
</script>
