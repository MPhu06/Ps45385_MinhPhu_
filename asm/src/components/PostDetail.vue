<template>
  <div class="row g-4">
    <div class="col-lg-8">
      <article class="card shadow-sm">
        <img
          src="https://picsum.photos/seed/detail/1200/400"
          class="card-img-top"
          alt="cover"
        />
        <div class="card-body">
          <h2 class="card-title">Tiêu đề bài viết {{ id }}</h2>
          <p class="text-muted">Đăng bởi Người dùng • Hôm nay</p>
          <p>
            Nội dung bài viết (mock). Đây là phần nội dung minh họa cho trang chi tiết.
          </p>
        </div>
      </article>

      <section class="mt-4">
        <h5 class="mb-3">Bình luận</h5>
        <div class="card mb-3">
          <div class="card-body">
            <form @submit.prevent="addComment">
              <div class="mb-3">
                <label class="form-label">Nội dung bình luận</label>
                <textarea v-model="commentText" rows="3" class="form-control"></textarea>
              </div>
              <button class="btn btn-primary">Gửi bình luận</button>
            </form>
          </div>
        </div>

        <ul class="list-group">
          <li v-for="c in comments" :key="c.id" class="list-group-item">
            <div class="d-flex justify-content-between">
              <strong>{{ c.user }}</strong>
              <small class="text-muted">{{ c.time }}</small>
            </div>
            <p class="mb-1">{{ c.text }}</p>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-outline-secondary">Sửa</button>
              <button class="btn btn-sm btn-outline-danger">Xóa</button>
            </div>
          </li>
        </ul>
      </section>
    </div>

    <div class="col-lg-4">
      <aside class="card shadow-sm">
        <div class="card-body">
          <h5 class="card-title">Thông tin khác</h5>
          <p class="text-muted">Tag, danh mục, trạng thái (mock)</p>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute();
const id = route.params.id;

const commentText = ref('');
const comments = ref([
  { id: 1, user: 'A', text: 'Bài viết hay quá!', time: 'Vừa xong' },
  { id: 2, user: 'B', text: 'Cảm ơn đã chia sẻ', time: '1 giờ trước' },
]);

function addComment() {
  if (!commentText.value.trim()) return;
  comments.value.push({
    id: Date.now(),
    user: 'Bạn',
    text: commentText.value,
    time: 'Vừa xong',
  });
  commentText.value = '';
}
</script>
