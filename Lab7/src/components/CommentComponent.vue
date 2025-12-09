<template>
  <div class="registration-layout">
    <div class="form-container">
      <h2>Form Đăng Ký</h2>
      <form @submit.prevent="register">
        <!-- Các input như bạn đã viết -->
        <div class="form-group">
          <label for="name">Họ tên:</label>
          <input type="text" id="name" v-model="formData.name">
        </div>
        <div class="form-group">
          <label for="email">Email:</label>
          <input type="email" id="email" v-model="formData.email">
        </div>
        <div class="form-group">
          <label for="password">Mật khẩu:</label>
          <input type="password" id="password" v-model="formData.password">
        </div>
        <button type="submit" class="submit-button">Đăng ký</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const formData = ref({
  name: '',
  email: '',
  password: ''
})

const emit = defineEmits(['registered'])

function register() {
  alert('Đăng ký thành công!')
  emit('registered', formData.value)   // gửi dữ liệu lên App.vue
}
</script>
