<template>
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-5">
      <div class="card shadow-sm">
        <div class="card-body">
          <h4 class="card-title mb-3">Đăng nhập</h4>
          <form @submit.prevent="onSubmit">
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input v-model="email" type="email" class="form-control" placeholder="you@example.com" />
            </div>
            <div class="mb-3">
              <label class="form-label">Mật khẩu</label>
              <input v-model="password" type="password" class="form-control" placeholder="••••••••" />
            </div>
            <button class="btn btn-primary w-100">Đăng nhập</button>
          </form>
          <p class="mt-3 mb-0 text-muted">
            Chưa có tài khoản? <router-link to="/register">Đăng ký</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { inject, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
const store = inject('store');
const router = useRouter();
const route = useRoute();
const email = ref('');
const password = ref('');

function onSubmit() {
  store.isAuthenticated = true;
  store.user = { name: 'Người dùng', email: email.value };
  const redirect = route.query.redirect || '/';
  router.push(redirect);
}
</script>
