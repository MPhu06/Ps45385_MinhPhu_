<template>
  <div class="mb-4">
    <h2>Tạo bài viết mới</h2>
    <input v-model="title" class="form-control mb-2" placeholder="MaSP" />
    <input v-model="author" class="form-control mb-2" placeholder="TenSP" />
     <input v-model="author" class="form-control mb-2" placeholder="SoLuong" />
      <input v-model="author" class="form-control mb-2" placeholder="DonGia" />
    <textarea v-model="content" class="form-control mb-2" placeholder="Nội dung bài viết"></textarea>
    <button class="btn btn-success" @click="submitPost">Đăng bài</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const emit = defineEmits(['add-post'])

const title = ref('')
const author = ref('')
const content = ref('')

function submitPost() {
  if (title.value && author.value && content.value) {
    emit('add-post', {
      title: title.value,
      author: author.value,
      content: content.value,
      backgroundColor: '#f8f9fa',
      textColor: '#000'
    })
    title.value = ''
    author.value = ''
    content.value = ''
  }
}
</script>
