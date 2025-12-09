<template>
  <div class="row justify-content-center">
    <div class="col-lg-8">
      <div class="card shadow-sm">
        <div class="card-body">
          <h4 class="card-title mb-3">Đăng bài viết</h4>
          <form @submit.prevent="onSubmit">
            <div class="mb-3">
              <label class="form-label">Tiêu đề</label>
              <input v-model="title" type="text" class="form-control" placeholder="Tiêu đề bài viết" />
            </div>
            <div class="mb-3">
              <label class="form-label">Nội dung</label>
              <textarea v-model="content" rows="6" class="form-control" placeholder="Nội dung..."></textarea>
            </div>
            <div class="mb-3">
              <label class="form-label">Ảnh minh họa (URL)</label>
              <input v-model="imageUrl" type="url" class="form-control" placeholder="https://..." />
            </div>
            <div class="d-flex gap-2">
              <button class="btn btn-primary">Đăng bài</button>
              <router-link to="/posts" class="btn btn-outline-secondary">Hủy</router-link>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const title = ref('');
const content = ref('');
const imageUrl = ref('');
function onSubmit() {
  alert('Đăng bài (mock) — chỉ khung giao diện');
}
</script>
