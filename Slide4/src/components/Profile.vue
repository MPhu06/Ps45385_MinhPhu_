<script>
export default {
  data() {
    return {
      name: '',
      email: '',
      password: ''
    }
  },
  created() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'))
    if (currentUser) {
      this.name = currentUser.name
      this.email = currentUser.email
      this.password = currentUser.password
    }
  },
  methods: {
    updateProfile() {
      let users = JSON.parse(localStorage.getItem('users')) || []
      const index = users.findIndex(u => u.email === this.email)
      if (index !== -1) {
        users[index].name = this.name
        users[index].password = this.password
        localStorage.setItem('users', JSON.stringify(users))
        localStorage.setItem('currentUser', JSON.stringify(users[index]))
        alert('Cập nhật thành công!')
      }
    }
  }
}
</script>
