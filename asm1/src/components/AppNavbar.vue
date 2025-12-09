<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
    <div class="container-fluid">
      <a class="navbar-brand" href="#">ASM1</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav me-auto">
          <li class="nav-item"><router-link class="nav-link" to="/">Trang chủ</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/login">Đăng nhập</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/register">Đăng ký</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/dang-bai">Đăng bài</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/thong-tin">Thông tin nhóm</router-link></li>
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">Chi tiết bài viết</a>
            <ul class="dropdown-menu">
              <li><router-link class="dropdown-item" to="/chi-tiet-1">Lab 1</router-link></li>
              <li><router-link class="dropdown-item" to="/chi-tiet-2">Lab 2</router-link></li>
              <li><router-link class="dropdown-item" to="/chi-tiet-3">Lab 3</router-link></li>
              <li><router-link class="dropdown-item" to="/chi-tiet-4">Lab 4 (VueJS)</router-link></li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
</script>
