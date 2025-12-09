<template>
  <div>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-sm navbar-light bg-light">
      <div class="container">
        <a class="navbar-brand" href="#">
          <img src="/images/logo-energy-pilates.png" alt="Logo" style="width: 150px;"/>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="collapsibleNavbar">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <a class="nav-link" href="#"><i class="fa-solid fa-list"></i> Bài viết</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#"><i class="fa-solid fa-film"></i> Video</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#"><i class="fa-solid fa-circle-info"></i> Giới thiệu</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#"><i class="fa-solid fa-calendar-days"></i> Sự kiện</a>
            </li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                <i class="fa-solid fa-user"></i> Tài khoản
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#">Đăng nhập</a></li>
                <li><a class="dropdown-item" href="#">Quên mật khẩu</a></li>
                <li><a class="dropdown-item" href="#">Đăng ký thành viên</a></li>
              </ul>
            </li>
          </ul>

          <ul class="navbar-nav d-flex">
            <li class="nav-item">
              <a class="nav-link" href="#">Tiếng Việt</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" href="#">Tiếng Anh</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <div class="container mt-4">
      <div class="row">
        <!-- Sidebar -->
        <div class="col-md-3 mb-4">
          <h2 class="text-info mb-3">Về tôi</h2>
          <div class="card blog bg-light mb-4">
            <img src="/images/avatar.png" class="card-img-top" alt="Avatar"/>
            <div class="card-body">
              <h5 class="card-title">Giới thiệu bản thân</h5>
              <p class="card-text">
                TS. Trần Hoàng, Tổ chức Tư vấn sức khỏe quốc tế độc lập<br>
                Châm ngôn: Ta không được chọn nơi mình sinh ra, nhưng ta được chọn cách mình sẽ sống
              </p>
            </div>
          </div>

          <h3 class="text-info mt-5">Chuyên mục</h3>
          
          <ul class="list-group">
            <li class="list-group-item active bg-info d-flex justify-content-between align-items-center">
              <a class="nav-link text-white" href="#">Chế độ tập</a>
              <span class="badge bg-primary rounded-pill">12</span>
            </li>
            <li class="list-group-item d-flex justify-content-between align-items-center">
              <a class="nav-link" href="#">Chế độ dinh dưỡng</a>
              <span class="badge bg-primary rounded-pill">15</span>
            </li>
            <li class="list-group-item d-flex justify-content-between align-items-center">
              <a class="nav-link" href="#">Cẩm nang cuộc sống</a>
              <span class="badge bg-primary rounded-pill">99</span>
            </li>
          </ul>
        </div>

        <!-- Article List -->
        <div class="col-md-9">
          <h2 class="text-center mb-4">Danh sách bài viết tin tức</h2>
          <div class="row g-4">
            <div 
              v-for="(article, index) in articles" 
              :key="index" 
              class="col-md-6 col-lg-4"
            >
              <div class="card h-100 shadow-sm">
                <img 
                  :src="article.image" 
                  :alt="article.title"
                  class="card-img-top"
                  style="height: 200px; object-fit: cover;"
                />
                <div class="card-body d-flex flex-column">
                  <h5 class="card-title">{{ article.title }}</h5>
                  <p class="card-text flex-grow-1">{{ article.description }}</p>
                  <button 
                    class="btn btn-primary mt-auto"
                    @click="viewArticle(article)"
                  >
                    Xem chi tiết
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Hiển thị bài viết được chọn -->
          <div v-if="selectedArticle" class="mt-5">
            <div class="alert alert-info">
              <h4>Bài viết đã chọn: {{ selectedArticle.title }}</h4>
              <p>{{ selectedArticle.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const selectedArticle = ref(null);

const articles = ref([
  {
    title: 'Công nghệ AI đang thay đổi thế giới',
    description: 'Trí tuệ nhân tạo (AI) đang trở thành một trong những công nghệ quan trọng nhất của thế kỷ 21, mang lại những thay đổi lớn trong nhiều lĩnh vực từ y tế, giáo dục đến kinh doanh.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop'
  },
  {
    title: 'Xu hướng phát triển web hiện đại',
    description: 'Vue.js, React và các framework JavaScript hiện đại đang giúp các nhà phát triển xây dựng các ứng dụng web nhanh chóng và hiệu quả hơn bao giờ hết.',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop'
  },
  {
    title: 'Bảo mật thông tin trong kỷ nguyên số',
    description: 'Với sự phát triển của công nghệ, việc bảo vệ thông tin cá nhân và dữ liệu doanh nghiệp trở nên quan trọng hơn bao giờ hết. Các biện pháp bảo mật hiện đại đang được áp dụng rộng rãi.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&h=300&fit=crop'
  }
]);

const viewArticle = (article) => {
  selectedArticle.value = article;
};
</script>

<style scoped>
.card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
}

.card-img-top {
  transition: transform 0.3s ease;
}

.card:hover .card-img-top {
  transform: scale(1.05);
}

h2 {
  color: #42b983;
  font-weight: bold;
}
</style>
