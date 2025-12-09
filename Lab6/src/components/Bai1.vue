<template>
  <div class="card p-4">
    <h4>Bài 1: Xếp loại học sinh</h4>
    <input
      type="number"
      v-model.number="score"
      class="form-control"
      placeholder="Nhập điểm trung bình"
      min="0"
      max="10"
    />
    <p class="mt-3">
      <strong>Kết quả:</strong>
      <span v-if="score === null || score === ''">Chưa nhập điểm</span>
      <span v-else-if="score < 0 || score > 10" class="text-danger">Vui lòng nhập điểm từ 0 đến 10!</span>
      <span v-else>{{ classify(score) }}</span>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const score = ref(null)
function classify(s) {
  if (s < 5) return 'Yếu'
  if (s < 6.5) return 'Trung bình'
  if (s < 8) return 'Khá'
  if (s < 9) return 'Giỏi'
  return 'Xuất sắc'
}
</script>
