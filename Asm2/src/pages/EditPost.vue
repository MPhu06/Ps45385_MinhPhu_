<template>
  <div class="container">

    <h2>Edit Post</h2>

    <div v-if="post" class="box">

      <form @submit.prevent="updatePost">

        <label>Title</label>
        <input v-model="post.title" required>

        <label>Content</label>
        <textarea v-model="post.content" rows="5" required></textarea>

        <label>Image (optional)</label>
        <input type="file" @change="onImageChange">

        <img v-if="previewImage" :src="previewImage" class="preview">

        <button>Save</button>

      </form>
    </div>

    <p v-else class="error">
      Post not found or you are not allowed to edit.
    </p>

  </div>
</template>

<script>
export default {
  name: "EditPost",

  data() {
    return {
      post: null,
      previewImage: ""
    };
  },

  mounted() {
    this.loadPost();
  },

  methods: {
    loadPost() {
      const id = this.$route.params.id;
      const posts = JSON.parse(localStorage.getItem("posts") || "[]");
      const user = JSON.parse(localStorage.getItem("user"));

      const post = posts.find(p => p.id == id);

      if (!post || post.userId !== user.id) {
        this.post = null;
        return;
      }

      this.post = { ...post };
      this.previewImage = post.image;
    },

    onImageChange(e) {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => this.previewImage = reader.result;
      reader.readAsDataURL(file);
    },

    updatePost() {
      let posts = JSON.parse(localStorage.getItem("posts") || "[]");
      const index = posts.findIndex(p => p.id === this.post.id);

      posts[index] = { ...this.post, image: this.previewImage };
      localStorage.setItem("posts", JSON.stringify(posts));

      this.$router.push("/");
    }
  }
};
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: 40px auto;
}

h2 {
  margin-bottom: 20px;
}

.box {
  border: 1px solid #ddd;
  padding: 20px;
}

label {
  display: block;
  margin-top: 15px;
}

input,
textarea {
  width: 100%;
  margin-top: 5px;
}

button {
  margin-top: 20px;
}

.preview {
  max-width: 100%;
  margin-top: 10px;
}

.error {
  color: #888;
  text-align: center;
}
</style>
