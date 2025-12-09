<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
    <div class="container">

      <router-link class="navbar-brand" to="/">
        MY BLOG
      </router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto align-items-center">

          <li class="nav-item">
            <router-link class="nav-link" to="/">Home</router-link>
          </li>

          <li class="nav-item" v-if="user">
            <router-link class="nav-link" to="/post/new">
              New Post
            </router-link>
          </li>

          <!-- NOT LOGGED IN -->
          <template v-if="!user">
            <li class="nav-item">
              <router-link class="nav-link" to="/login">
                Login
              </router-link>
            </li>

            <li class="nav-item">
              <router-link class="nav-link text-warning" to="/register">
                Register
              </router-link>
            </li>
          </template>

          <!-- LOGGED IN -->
          <template v-else>
            <li class="nav-item dropdown ms-3">
              <a
                class="nav-link dropdown-toggle d-flex align-items-center"
                href="#"
                data-bs-toggle="dropdown"
              >
                <img
                  :src="user.avatar || defaultAvatar"
                  class="avatar me-2"
                />
                {{ user.name }}
              </a>

              <ul class="dropdown-menu dropdown-menu-end">
                <li>
                  <router-link class="dropdown-item" to="/profile">
                    Profile
                  </router-link>
                </li>

                <li>
                  <button
                    class="dropdown-item text-danger"
                    @click="logout"
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </li>
          </template>

        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "Navbar",

  data() {
    return {
      user: null,
      defaultAvatar: "https://via.placeholder.com/150"
    };
  },

  mounted() {
    this.user = JSON.parse(localStorage.getItem("user"));
  },

  methods: {
    logout() {
      localStorage.removeItem("user");
      this.user = null;
      this.$router.push("/login");
    }
  }
};
</script>

<style scoped>
.navbar {
  font-family: "Times New Roman", Times, serif;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}
</style>
