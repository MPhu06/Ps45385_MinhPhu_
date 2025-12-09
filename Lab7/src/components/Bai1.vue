<template>
  <div id="todo-app">
    <div class="container">
      <h1>Quản lý công việc</h1>

      <div class="input-section">
        <label for="new-todo">Tên công việc:</label>
        <input type="text" id="new-todo" v-model="newToDo" @keyup.enter="addList" placeholder="Nhập tên công việc">
        <button @click="addList" class="add-button">Thêm công việc</button>
      </div>

      <hr class="divider">

      <ul class="todo-list">
        <li v-for="(job, index) in jobs" :key="index" class="todo-item">
          <span class="bullet-point">•</span>

          <span class="job-text">{{ job }}</span>

          <button @click="removeList(index)" class="delete-button">Xóa</button>
        </li>
      </ul>

      <p v-if="jobs.length === 0" class="empty-message">
        Không có công việc nào.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const newToDo = ref("");

const jobs = ref(['Ăn sáng', 'Đi học', 'Chơi bóng rổ']);

const addList = () => {
  if (newToDo.value.trim()) {
    jobs.value.push(newToDo.value.trim());
    newToDo.value = '';
  }
};

const removeList = (index) => {
  jobs.value.splice(index, 1);
};
</script>

<style scoped>

</style>