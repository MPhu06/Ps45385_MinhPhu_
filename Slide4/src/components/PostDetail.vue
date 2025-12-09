<template>
  <div class="container mt-4">
    <h2>{{ post.title }}</h2>
    <p>{{ post.content }}</p>
    <hr>
    <h4>Bình luận</h4>
    <ul>
      <li v-for="c in post.comments" :key="c.id">
        <strong>{{ c.author }}</strong>: {{ c.text }} ({{ c.time }})
      </li>
    </ul>
    <form @submit.prevent="addComment">
      <input type="text" v-model="commentText" class="form-control" placeholder="Viết bình luận...">
      <button class="btn btn-secondary mt-2">Gửi</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      post: {},
      commentText: ''
    }
  },
  created() {
    const posts = JSON.parse(localStorage.getItem('posts')) || []
    const id = this.$route.params.id
    this.post = posts.find(p => p.id == id)
  },
  methods: {
    addComment() {
      const currentUser = JSON.parse(localStorage.getItem('currentUser'))
      if (!currentUser) {
        alert('Bạn cần đăng nhập để bình luận!')
        return
      }

      const newComment = {
        id: Date.now(),
        author: currentUser.name,
        text: this.commentText,
        time: new Date().toLocaleString()
      }

      this.post.comments.push(newComment)

      // cập nhật lại localStorage
      let posts = JSON.parse(localStorage.getItem('posts')) || []
      const index = posts.findIndex(p => p.id == this.post.id)
      posts[index] = this.post
      localStorage.setItem('posts', JSON.stringify(posts))

      this.commentText = ''
    }
  }
}
</script>
