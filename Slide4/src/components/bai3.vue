<template>
  <!-- Hiển thị lời chào -->
  <h1>{{ greeting }}</h1>
  <!-- Tạo nút thay đổi nội dung -->
  <button v-bind:title="buttonTitle" @click="changeGreeting">Click để thay đổi</button>
</template>

<script setup>
import { ref } from 'vue';

const buttonTitle = ref('Xin chào bạn!');
const greeting = ref('Xin chào bạn!');

const changeGreeting = () => {
  buttonTitle.value = 'Hello World!';
  greeting.value = 'Hello World!';
};
</script>

<style scoped>
h1 {
  margin: 20px 0;
  color: #42b983;
}

button {
  padding: 10px 20px;
  font-size: 16px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover {
  background-color: #35a372;
}
</style>

