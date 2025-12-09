<template>
  <div>
    <h3>Danh sách sản phẩm</h3>

    <table class="table table-bordered">
      <thead>
        <tr>
          <th>STT</th>
          <th>Mã SP</th>
          <th>Tên SP</th>
          <th>Số lượng</th>
          <th>Đơn giá</th>
          <th>Thành tiền</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(sp, index) in posts" :key="sp.MaSP">
          <td>{{ index + 1 }}</td>
          <td>{{ sp.MaSP }}</td>
          <td>{{ sp.TenSP }}</td>
          <td>{{ sp.SoLuong }}</td>
          <td>{{ sp.DonGia }}</td>
          <td>{{ sp.SoLuong * sp.DonGia }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  posts: Array
})
</script>
