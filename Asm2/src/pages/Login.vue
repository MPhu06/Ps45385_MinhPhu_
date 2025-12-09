<template>
  <div class="login-page d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow-lg p-4" style="width: 420px;">

      <h3 class="text-center mb-4 fw-bold">Đăng nhập</h3>

      <!-- FORM -->
      <form @submit.prevent="handleLogin">

        <!-- Email -->
        <div class="mb-3">
          <label class="form-label fw-semibold">Email</label>
          <input 
            type="email" 
            class="form-control" 
            v-model="email" 
            required
          />
        </div>

        <!-- Password -->
        <div class="mb-3">
          <label class="form-label fw-semibold">Mật khẩu</label>
          <input 
            type="password" 
            class="form-control" 
            v-model="password" 
            required
          />
        </div>

        <!-- Nút đăng nhập -->
        <button class="btn btn-primary w-100 mt-2">
          Đăng nhập
        </button>

      </form>

      <div class="text-center mt-3">
        Chưa có tài khoản?
        <router-link to="/register" class="text-primary fw-semibold">Đăng ký</router-link>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "Login",

  data() {
    return {
      email: "",
      password: ""
    };
  },

  methods: {
    handleLogin() {
      const users = JSON.parse(localStorage.getItem("users") || "[]");

      const user = users.find(
        (u) => u.email === this.email && u.password === this.password
      );

      if (!user) {
        alert("Sai email hoặc mật khẩu!");
        return;
      }

      localStorage.setItem("user", JSON.stringify(user));

      alert("Đăng nhập thành công!");
      this.$router.push("/");
    }
  },
};
</script>

<style scoped>
.login-page {
  background: url('/img/Toji.png') center/cover no-repeat;
  position: relative;
}

.login-page::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.4);
}

.card {
  position: relative;
  z-index: 2;
}
</style>
