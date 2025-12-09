<template>
  <div class="mb-4">
    <h3>Thêm sản phẩm</h3>

    <input v-model="MaSP" class="form-control mb-2" placeholder="Mã SP" />
    <input v-model="TenSP" class="form-control mb-2" placeholder="Tên SP" />
    <input v-model.number="SoLuong" type="number" class="form-control mb-2" placeholder="Số lượng" />
    <input v-model.number="DonGia" type="number" class="form-control mb-2" placeholder="Đơn giá" />

    <button class="btn btn-success" @click="addSanPham">Thêm</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

/* ✅ TRÙNG 100% với App.vue */
const emit = defineEmits(['add-new-post'])

const MaSP = ref('')
const TenSP = ref('')
const SoLuong = ref(0)
const DonGia = ref(0)

function addSanPham() {
  emit('add-new-post', {
    MaSP: MaSP.value,
    TenSP: TenSP.value,
    SoLuong: SoLuong.value,
    DonGia: DonGia.value
  })

  // reset form
  MaSP.value = ''
  TenSP.value = ''
  SoLuong.value = 0
  DonGia.value = 0
}
</script>
