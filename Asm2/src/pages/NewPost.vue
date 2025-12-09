<template>
  <div class="container py-5" style="max-width: 800px;">

    <h2 class="fw-bold mb-4 text-center">Đăng bài viết mới</h2>

    <div class="card shadow p-4">

      <form @submit.prevent="createPost">

        <!-- Tiêu đề -->
        <div class="mb-3">
          <label class="form-label fw-semibold">Tiêu đề bài viết</label>
          <input 
            type="text" 
            class="form-control" 
            v-model="title" 
            required
          />
        </div>

        <!-- Nội dung -->
        <div class="mb-3">
          <label class="form-label fw-semibold">Nội dung</label>
          <textarea 
            class="form-control" 
            rows="6" 
            v-model="content" 
            required
          ></textarea>
        </div>

        <!-- Hình ảnh -->
        <div class="mb-3">
          <label class="form-label fw-semibold">Ảnh minh họa (Không bắt buộc)</label>
          <input 
            type="file" 
            class="form-control" 
            @change="onImageSelected"
          />
        </div>

        <div v-if="previewImage" class="text-center my-3">
          <img :src="previewImage" class="img-fluid rounded shadow" style="max-height: 250px;">
        </div>

        <!-- Nút Đăng -->
        <button class="btn btn-primary w-100 py-2">
          Đăng bài
        </button>

      </form>

    </div>

  </div>
</template>

<script>
export default {
  name: "NewPost",

  data() {
    return {
      title: "",
      content: "",
      image: "",
      previewImage: ""
    };
  },

  methods: {
    onImageSelected(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        this.image = reader.result;
        this.previewImage = reader.result;
      };
      reader.readAsDataURL(file);
    },

    createPost() {
      const currentUser = JSON.parse(localStorage.getItem("user"));
      if (!currentUser) {
        alert("Bạn phải đăng nhập trước!");
        this.$router.push("/login");
        return;
      }

      const posts = JSON.parse(localStorage.getItem("posts") || "[]");

      const newPost = {
        id: Date.now(),
        title: this.title,
        content: this.content,
        image: this.image,
        userId: currentUser.id,
        userName: currentUser.name,
        createdAt: new Date().toLocaleString(),
        comments: []
      };

      posts.push(newPost);
      localStorage.setItem("posts", JSON.stringify(posts));

      alert("Đăng bài thành công!");

      this.$router.push("/");
    }
  }
};
</script>

<style scoped>
.card {
  border-radius: 12px;
}
</style>
