<template>
  <div>
    <h2>Trang cá nhân</h2>
    <nav>
      <router-link to="/profile/info">Thông tin</router-link> |
      <router-link to="/profile/settings">Cài đặt</router-link>
    </nav>
    <router-view></router-view>
  </div>
</template>
