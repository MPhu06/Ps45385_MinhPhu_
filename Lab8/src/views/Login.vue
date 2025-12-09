<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
function login() {
  localStorage.setItem('isAuthenticated', 'true')
  router.push({ name: 'Dashboard' })
}
</script>

<template>
  <div>
    <h2>Đăng nhập</h2>
    <button @click="login">Giả lập đăng nhập</button>
  </div>
</template>
