<template>
  <div class="container my-5">
    <div class="row justify-content-center">
      <div class="col-lg-5 col-md-7">
        <div class="card p-4">
          <ul class="nav nav-tabs card-header-tabs" role="tablist">
            <li class="nav-item">
              <a class="nav-link" data-bs-toggle="tab" href="#register">
                <i class="fas fa-user-plus"></i> Đăng Ký
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link active" data-bs-toggle="tab" href="#login">
                <i class="fas fa-sign-in-alt"></i> Đăng Nhập
              </a>
            </li>
          </ul>

          <div class="card-body">
            <div class="tab-content">
              <!-- Register -->
              <div id="register" class="tab-pane fade">
                <!-- copy nguyên form đăng ký -->
              </div>
              <!-- Login -->
              <div id="login" class="tab-pane active fade show">
                <!-- copy nguyên form đăng nhập -->
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>
