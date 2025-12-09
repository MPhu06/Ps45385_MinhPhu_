<template>
  <div class="border rounded p-3 mb-2 shadow-sm">
    <b>{{ comment.userName }}</b>
    <small class="text-muted d-block">{{ comment.time }}</small>
    <p class="mt-2 mb-0">{{ comment.text }}</p>
  </div>
</template>

<script>
export default {
  name: "CommentItem",
  props: ["comment"]
};
</script>
