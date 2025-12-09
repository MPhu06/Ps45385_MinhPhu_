<template>
  <div class="p-4">
    <h2>Thông tin cá nhân</h2>
    <form>
      <input v-model="user.name" class="form-control mb-2" placeholder="Họ và tên" />
      <input v-model="user.age" type="number" class="form-control mb-2" placeholder="Tuổi" />
      <input v-model="user.email" type="email" class="form-control mb-2" placeholder="Email" />
    </form>
    <div class="bg-dark text-white p-3 rounded mt-3">
      <p><strong>Họ và Tên:</strong> {{ user.name }}</p>
      <p><strong>Tuổi:</strong> {{ user.age }}</p>
      <p><strong>Email:</strong> {{ user.email }}</p>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
const user = reactive({ name: '', age: null, email: '' })
</script>
