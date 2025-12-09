<template>
  <div class="container mt-5" style="max-width: 500px;">
    <h2 class="text-center mb-4">Login</h2>
    <form @submit.prevent="handleLogin">
      <div class="mb-3">
        <label class="form-label">Email</label>
        <input 
          type="email" 
          class="form-control" 
          v-model="email" 
          placeholder="Nhập email của bạn" 
          required
        />
      </div>
      <div class="mb-3">
        <label class="form-label">Password</label>
        <input 
          type="password" 
          class="form-control" 
          v-model="password" 
          placeholder="Nhập mật khẩu" 
          required
        />
      </div>
      <button type="submit" class="btn btn-success w-100">Login</button>
    </form>

    <!-- Thông báo -->
    <div v-if="message" class="alert mt-3" 
         :class="{'alert-success': success, 'alert-danger': !success}">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const message = ref('')
const success = ref(false)

const handleLogin = () => {
  if (email.value === 'admin@example.com' && password.value === '123456') {
    success.value = true
    message.value = 'Đăng nhập thành công!'
  } else {
    success.value = false
    message.value = 'Sai email hoặc mật khẩu!'
  }
}
</script>

<style scoped>
.container {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.1);
}
</style>
