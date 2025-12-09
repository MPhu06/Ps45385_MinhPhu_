<template>
  <div class="row justify-content-center">
    <div class="col-md-8 col-lg-6">
      <div class="card shadow-sm">
        <div class="card-body">
          <h4 class="card-title mb-3">Thông tin cá nhân</h4>
          <div class="text-center mb-3">
            <img class="rounded-circle" src="https://i.pravatar.cc/120" width="120" height="120" />
          </div>
          <form @submit.prevent="save">
            <div class="mb-3">
              <label class="form-label">Tên</label>
              <input v-model="name" type="text" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input v-model="email" type="email" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Mật khẩu</label>
              <input v-model="password" type="password" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Ảnh đại diện (URL)</label>
              <input v-model="avatar" type="url" class="form-control" />
            </div>
            <button class="btn btn-primary">Lưu</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const name = ref('Người dùng');
const email = ref('user@example.com');
const password = ref('');
const avatar = ref('');
function save() {
  alert('Thông tin đã được lưu (mock)');
}
</script>
