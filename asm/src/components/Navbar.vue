<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <router-link class="navbar-brand" to="/">Blog</router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navContent"
        aria-controls="navContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="navContent" class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/posts">Bài viết</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/posts/new">Đăng bài</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/profile">Thông tin cá nhân</router-link>
          </li>
        </ul>

        <ul class="navbar-nav">
          <li v-if="!store.isAuthenticated" class="nav-item">
            <router-link class="nav-link" to="/login">Đăng nhập</router-link>
          </li>
          <li v-if="!store.isAuthenticated" class="nav-item">
            <router-link class="nav-link" to="/register">Đăng ký</router-link>
          </li>
          <li v-else class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
            >
              {{ store.user.name }}
            </a>
            <ul class="dropdown-menu dropdown-menu-end">
              <li>
                <button class="dropdown-item" @click="logout">Đăng xuất</button>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { inject } from 'vue';
import { useRouter } from 'vue-router';
const store = inject('store');
const router = useRouter();

function logout() {
  store.isAuthenticated = false;
  store.user = { name: 'Guest', email: '' };
  router.push('/');
}
</script>
