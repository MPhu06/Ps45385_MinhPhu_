<template>
  <div class="min-vh-100 d-flex flex-column">
    <Navbar />
    <main class="container py-4 flex-grow-1">
      <router-view />
    </main>
    <footer class="border-top py-3 text-center text-muted">
      <small>© 2025 Blog Skeleton</small>
    </footer>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue';
</script>
