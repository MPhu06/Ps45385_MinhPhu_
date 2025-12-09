<script>
export default {
  data() {
    return {
      title: '',
      content: '',
      image: null
    }
  },
  methods: {
    uploadImage(event) {
      this.image = event.target.files[0]
    },
    publish() {
      let posts = JSON.parse(localStorage.getItem('posts')) || []

      const currentUser = JSON.parse(localStorage.getItem('currentUser'))
      if (!currentUser) {
        alert('Bạn cần đăng nhập để đăng bài!')
        return
      }

      const newPost = {
        id: Date.now(),
        title: this.title,
        content: this.content,
        author: currentUser.name,
        image: this.image ? this.image.name : null,
        comments: []
      }

      posts.push(newPost)
      localStorage.setItem('posts', JSON.stringify(posts))

      alert('Đăng bài thành công!')
      this.$router.push('/posts')
    }
  }
}
</script>
