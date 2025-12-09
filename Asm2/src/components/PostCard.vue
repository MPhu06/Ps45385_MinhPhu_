<template>
  <div class="card h-100">

    <img
      :src="post.image || '/img/default.jpg'"
      class="card-img-top"
    >

    <div class="card-body">

      <h5 class="card-title">
        {{ post.title }}
      </h5>

      <p class="text-muted">
        {{ post.userName }} · {{ post.createdAt }}
      </p>

      <p class="card-text">
        {{ post.content }}
      </p>

      <router-link :to="`/post/${post.id}`">
        Read more
      </router-link>

      <div v-if="isAuthor">
        |
        <router-link :to="`/post/edit/${post.id}`">
          Edit
        </router-link>

        |
        <button @click="$emit('delete', post.id)">
          Delete
        </button>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "PostCard",
  props: ["post", "currentUser"],

  computed: {
    isAuthor() {
      return this.currentUser && this.currentUser.id === this.post.userId;
    }
  }
};
</script>
