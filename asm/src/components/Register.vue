<template>
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-5">
      <div class="card shadow-sm">
        <div class="card-body">
          <h4 class="card-title mb-3">Đăng ký</h4>
          <form @submit.prevent="onSubmit">
            <div class="mb-3">
              <label class="form-label">Tên</label>
              <input v-model="name" type="text" class="form-control" placeholder="Tên của bạn" />
            </div>
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input v-model="email" type="email" class="form-control" placeholder="you@example.com" />
            </div>
            <div class="mb-3">
              <label class="form-label">Mật khẩu</label>
              <input v-model="password" type="password" class="form-control" />
            </div>
            <button class="btn btn-primary w-100">Tạo tài khoản</button>
          </form>
          <p class="mt-3 mb-0 text-muted">
            Đã có tài khoản? <router-link to="/login">Đăng nhập</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const name = ref('');
const email = ref('');
const password = ref('');
function onSubmit() {
  alert('Đăng ký thành công (mock)');
}
</script>
