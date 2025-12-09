<template>
  <div>

    <!-- HERO -->
    <section class="hero">
      <h1>Welcome to My Blog</h1>
      <p>Share your stories and moments</p>

      <router-link to="/post/new" class="btn-write">
        Write a post
      </router-link>
    </section>

    <!-- POSTS -->
    <div class="container">

      <h2>Latest Posts</h2>

      <!-- No posts -->
      <p v-if="posts.length === 0" class="empty">
        No posts yet.
      </p>

      <!-- Post list -->
      <div class="row" v-else>
        <div class="col-md-4" v-for="post in posts" :key="post.id">
          <PostCard
            :post="post"
            :currentUser="currentUser"
            @delete="deletePost"
          />
        </div>
      </div>

    </div>

    <!-- FOOTER -->
    <footer>
      © 2025 My Blog
    </footer>

  </div>
</template>

<script>
import PostCard from "../components/PostCard.vue";

export default {
  name: "Home",
  components: { PostCard },

  data() {
    return {
      posts: [],
      currentUser: null
    };
  },

  mounted() {
    this.currentUser = JSON.parse(localStorage.getItem("user"));
    this.loadPosts();
  },

  methods: {
    loadPosts() {
      this.posts = JSON.parse(localStorage.getItem("posts") || "[]");
      this.posts.sort((a, b) => b.id - a.id);
    },

    deletePost(id) {
      if (!confirm("Delete this post?")) return;

      let posts = JSON.parse(localStorage.getItem("posts") || "[]");
      posts = posts.filter(p => p.id !== id);
      localStorage.setItem("posts", JSON.stringify(posts));
      this.loadPosts();
    }
  }
};
</script>

<style scoped>
/* HERO */
.hero {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  border-bottom: 1px solid #ddd;   /* ✅ thêm border */
}

/* CONTENT */
.container {
  margin-top: 40px;
}

/* Tiêu đề */
h2 {
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ddd;   /* ✅ border dưới tiêu đề */
}

/* Post card */
.card {
  border: 1px solid #ddd;          /* ✅ border bài viết */
}

/* Khi không có bài */
.empty {
  color: #888;
  border: 1px dashed #ccc;         /* ✅ border dashed */
  padding: 20px;
  text-align: center;
}

/* FOOTER */
footer {
  margin-top: 60px;
  padding: 20px;
  text-align: center;
  color: #777;
  border-top: 1px solid #ddd;      /* ✅ border footer */
}

</style>
