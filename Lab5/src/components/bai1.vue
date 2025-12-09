<template>
  <div class="p-4 text-center">
    <p class="fs-4">{{ message }}</p>
    <button class="btn btn-primary" @click="updateMessage">Thay đổi thông điệp</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const message = ref('Thông điệp ban đầu')
const updateMessage = () => {
  message.value = 'Thông điệp đã được thay đổi!'
}
</script>
