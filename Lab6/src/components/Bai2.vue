<template>
  <div class="card p-4">
    <h4>Bài 2: Nhập tháng và in ra mùa</h4>
    <input type="number" v-model.number="month" class="form-control" placeholder="Nhập tháng (1–12)" />
    <p class="mt-3" v-if="month < 1 || month > 12" style="color: red">Vui lòng nhập tháng từ 1 đến 12!</p>
    <p v-else-if="month <= 3">Mùa Xuân</p>
    <p v-else-if="month <= 6">Mùa Hè</p>
    <p v-else-if="month <= 9">Mùa Thu</p>
    <p v-else>Mùa Đông</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const month = ref(1)
</script>
