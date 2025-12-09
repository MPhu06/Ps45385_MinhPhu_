<template>
  <div class="row">
    <div class="col-lg-8">
      <div class="card mb-4">
        <img src="https://picsum.photos/800/300" class="card-img-top" />
        <div class="card-body">
          <h3 class="card-title">Tiêu đề bài viết</h3>
          <p class="text-muted">Đăng bởi Người dùng • Hôm nay</p>
          <p>Nội dung bài viết mẫu. Đây là phần mô tả chi tiết bài viết.</p>
        </div>
      </div>

      <div class="card mb-3">
        <div class="card-body">
          <h5 class="card-title">Bình luận</h5>
          <form @submit.prevent="addComment">
            <div class="mb-3">
              <textarea v-model="comment" class="form-control" rows="3" placeholder="Viết bình luận..."></textarea>
            </div>
            <button class="btn btn-primary">Gửi bình luận</button>
          </form>
        </div>
      </div>

      <ul class="list-group">
        <li v-for="(c, index) in comments" :key="index" class="list-group-item">
          <strong>{{ c.user }}</strong> <small class="text-muted">{{ c.time }}</small>
          <p>{{ c.text }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const comment = ref('');
const comments = ref([
  { user: 'A', text: 'Bài viết hay quá!', time: 'Vừa xong' },
  { user: 'B', text: 'Cảm ơn đã chia sẻ', time: '1 giờ trước' },
]);
function addComment() {
  if (comment.value.trim()) {
    comments.value.push({ user: 'Bạn', text: comment.value, time: 'Vừa xong' });
    comment.value = '';
  }
}
</script>
