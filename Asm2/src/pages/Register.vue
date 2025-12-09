<template>
  <div class="register-page d-flex justify-content-center align-items-center vh-100">
    <div class="card shadow-lg p-4" style="width: 450px;">

      <h3 class="text-center mb-4 fw-bold">Create Account</h3>

      <!-- FORM -->
      <form @submit.prevent="handleRegister">

        <!-- Name -->
        <div class="mb-3">
          <label class="form-label fw-semibold">Full Name</label>
          <input
            type="text"
            class="form-control"
            v-model="name"
            required
          />
        </div>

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
          <label class="form-label fw-semibold">Password</label>
          <input
            type="password"
            class="form-control"
            v-model="password"
            required
          />
        </div>

        <!-- Confirm Password -->
        <div class="mb-3">
          <label class="form-label fw-semibold">Confirm Password</label>
          <input
            type="password"
            class="form-control"
            v-model="confirmPassword"
            required
          />
        </div>

        <!-- Submit -->
        <button class="btn btn-success w-100 mt-2">
          Sign Up
        </button>

      </form>

      <div class="text-center mt-3">
        Already have an account?
        <router-link to="/login" class="text-primary fw-semibold">
          Login
        </router-link>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "Register",

  data() {
    return {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    };
  },

  methods: {
    handleRegister() {
      if (this.password !== this.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users") || "[]");

      if (users.some(u => u.email === this.email)) {
        alert("This email already exists!");
        return;
      }

      const newUser = {
        id: Date.now(),
        name: this.name,
        email: this.email,
        password: this.password,
        avatar: ""
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Registration successful!");
      this.$router.push("/login");
    }
  }
};
</script>

<style scoped>
.register-page {
  background: url('/img/Toji.png') center/cover no-repeat;
  position: relative;
}

.register-page::before {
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
