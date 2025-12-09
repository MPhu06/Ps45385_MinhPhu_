<template>
  <div class="container py-5" v-if="user">
    <h2 class="fw-bold mb-4 text-center">Thông tin cá nhân</h2>

    <div class="row justify-content-center">
      <div class="col-md-8">

        <div class="card shadow-sm p-4">

          <!-- Ảnh đại diện -->
          <div class="text-center mb-4">
            <img 
              :src="previewAvatar || user.avatar || defaultAvatar" 
              class="rounded-circle shadow" 
              style="width: 140px; height: 140px; object-fit: cover;"
            />
            <input type="file" class="form-control mt-3" @change="onAvatarChange" />
          </div>

          <!-- Họ tên -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Họ và tên</label>
            <input type="text" class="form-control" v-model="editUser.name" />
          </div>

          <!-- Email -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Email</label>
            <input type="email" class="form-control" v-model="editUser.email" />
          </div>

          <hr />

          <!-- Đổi mật khẩu -->
          <h5 class="fw-bold">Đổi mật khẩu</h5>

          <div class="mb-3">
            <label class="form-label fw-semibold">Mật khẩu hiện tại</label>
            <input type="password" class="form-control" v-model="oldPassword" />
          </div>

          <div class="mb-3">
            <label class="form-label fw-semibold">Mật khẩu mới</label>
            <input type="password" class="form-control" v-model="newPassword" />
          </div>

          <div class="mt-4">
            <button class="btn btn-primary w-100" @click="updateProfile">
              Lưu thay đổi
            </button>
          </div>

        </div>

      </div>
    </div>

  </div>

  <!-- Khi chưa đăng nhập -->
  <div v-else class="container py-5 text-center">
    <h3 class="text-danger">Bạn chưa đăng nhập!</h3>
    <router-link to="/login" class="btn btn-secondary mt-3">Đăng nhập ngay</router-link>
  </div>
</template>

<script>
export default {
  name: "Profile",

  data() {
    return {
      user: null,
      editUser: {},
      oldPassword: "",
      newPassword: "",
      previewAvatar: "",
      defaultAvatar: "https://via.placeholder.com/150"
    };
  },

  mounted() {
    this.loadUser();
  },

  methods: {
    loadUser() {
      const u = JSON.parse(localStorage.getItem("user"));
      if (u) {
        this.user = u;
        this.editUser = { ...u };
      }
    },

    onAvatarChange(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        this.previewAvatar = reader.result;
        this.editUser.avatar = reader.result;
      };
      reader.readAsDataURL(file);
    },

    updateProfile() {
      // Nếu có nhập mật khẩu cũ
      if (this.oldPassword) {
        if (this.oldPassword !== this.user.password) {
          alert("Mật khẩu hiện tại không đúng!");
          return;
        }

        if (!this.newPassword) {
          alert("Vui lòng nhập mật khẩu mới!");
          return;
        }

        this.editUser.password = this.newPassword;
      }

      // Cập nhật danh sách users
      let users = JSON.parse(localStorage.getItem("users") || "[]");
      users = users.map(u => (u.id === this.user.id ? this.editUser : u));
      localStorage.setItem("users", JSON.stringify(users));

      // Cập nhật user đang đăng nhập
      localStorage.setItem("user", JSON.stringify(this.editUser));
      this.user = { ...this.editUser };

      alert("Cập nhật thông tin thành công!");

      // Reset form mật khẩu
      this.oldPassword = "";
      this.newPassword = "";
    }
  }
};
</script>

<style scoped>
.card {
  border-radius: 12px;
}
</style>
