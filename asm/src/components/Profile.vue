<template>
  <div class="row justify-content-center">
    <div class="col-md-8 col-lg-6">
      <div class="card shadow-sm">
        <div class="card-body">
          <h4 class="card-title mb-3">Thông tin cá nhân</h4>

          <div class="text-center mb-3">
            <img
              class="rounded-circle"
              src="https://i.pravatar.cc/120"
              width="120"
              height="120"
              alt="avatar"
            />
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
            <div class="d-flex gap-2">
              <button class="btn btn-primary">Lưu</button>
              <button type="button" class="btn btn-outline-secondary" @click="reset">
                Hủy
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { inject, ref } from 'vue';
const store = inject('store');

const name = ref(store.user.name || '');
const email = ref(store.user.email || '');
const password = ref('');
const avatar = ref('');

function save() {
  store.user.name = name.value || store.user.name;
  store.user.email = email.value || store.user.email;
  alert('Đã lưu (mock)');
}
function reset() {
  name.value = store.user.name;
  email.value = store.user.email;
  password.value = '';
  avatar.value = '';
}
</script>
