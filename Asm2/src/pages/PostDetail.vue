<template>
  <div class="container py-5" v-if="post">

    <h2 class="fw-bold mb-3">{{ post.title }}</h2>
    <p class="text-muted mb-4">
      Đăng bởi <b>{{ post.userName }}</b> – {{ post.createdAt }}
    </p>

    <div class="row g-4">

      <div class="col-lg-8">
        <div class="h-100">
          <div v-if="post.image" class="text-center mb-4">
            <img :src="post.image" class="img-fluid rounded shadow" style="max-height: 350px;" />
          </div>

          <p class="mt-4" style="font-size: 17px; line-height: 1.6;">
            {{ post.content }}
          </p>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="h-100 p-3 border rounded shadow-sm bg-light">
          <h4 class="fw-bold mb-3">Bình luận</h4>

          <p v-if="post.comments.length === 0" class="text-muted">Chưa có bình luận nào.</p>

          <CommentItem v-for="(cmt, index) in post.comments" :key="index" :comment="cmt" />

          <div class="card p-3 mt-4 shadow-sm">
            <h5 class="fw-semibold mb-2">Viết bình luận</h5>

            <div v-if="!currentUser" class="text-muted">
              <router-link to="/login" class="text-primary fw-semibold">Đăng nhập</router-link> để bình luận.
            </div>

            <div v-else>
              <textarea class="form-control mb-3" rows="3" v-model="commentText"
                placeholder="Nhập bình luận..."></textarea>

              <button class="btn btn-primary" @click="addComment">Gửi bình luận</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>

  <div v-else class="container py-5 text-center">
    <h3 class="text-danger">Bài viết không tồn tại!</h3>
  </div>
</template>

<script>
// ... (Phần Script giữ nguyên)
import CommentItem from "../components/CommentItem.vue";

export default {
  name: "PostDetail",
  components: { CommentItem },

  data() {
    return {
      post: null,
      commentText: "",
      currentUser: null
    };
  },

  mounted() {
    this.loadPost();
  },

  methods: {
    loadPost() {
      const id = this.$route.params.id;
      const posts = JSON.parse(localStorage.getItem("posts") || "[]");

      this.post = posts.find((p) => p.id == id);
      this.currentUser = JSON.parse(localStorage.getItem("user"));
    },

    addComment() {
      if (!this.commentText.trim()) {
        alert("Nội dung bình luận không được để trống!");
        return;
      }

      const posts = JSON.parse(localStorage.getItem("posts") || "[]");
      const index = posts.findIndex((p) => p.id == this.post.id);

      const newComment = {
        userId: this.currentUser.id,
        userName: this.currentUser.name,
        text: this.commentText,
        time: new Date().toLocaleString()
      };

      posts[index].comments.push(newComment);

      localStorage.setItem("posts", JSON.stringify(posts));

      this.post = posts[index];
      this.commentText = "";
    }
  }
};
</script>

<style scoped>
img {
  border-radius: 10px;
}
</style>