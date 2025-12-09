<template>
  <div class="container mt-4">
    <h2>Register</h2>
    <form @submit.prevent="register">
      <div class="mb-3">
        <label>Name</label>
        <input type="text" class="form-control" v-model="name" required>
      </div>
      <div class="mb-3">
        <label>Email</label>
        <input type="email" class="form-control" v-model="email" required>
      </div>
      <div class="mb-3">
        <label>Password</label>
        <input type="password" class="form-control" v-model="password" required>
      </div>
      <button class="btn btn-primary">Register</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      name: '',
      email: '',
      password: ''
    }
  },
  methods: {
    register() {
      // Lấy danh sách user đã có trong localStorage
      let users = JSON.parse(localStorage.getItem('users')) || []

      // Kiểm tra email đã tồn tại chưa
      const exists = users.find(u => u.email === this.email)
      if (exists) {
        alert('Email đã được đăng ký!')
        return
      }

      // Tạo user mới
      const newUser = {
        name: this.name,
        email: this.email,
        password: this.password
      }

      // Lưu vào localStorage
      users.push(newUser)
      localStorage.setItem('users', JSON.stringify(users))

      alert('Đăng ký thành công!')

      // Chuyển hướng sang trang login
      this.$router.push('/login')
    }
  }
}
</script>
