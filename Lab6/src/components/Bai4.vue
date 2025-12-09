<template>
  <div>
    <h4 class="mb-3">Bài 4: Quản lý học sinh</h4>
    <form @submit.prevent="submitForm" class="mb-4">
      <input type="text" v-model="student.name" class="form-control mb-2" placeholder="Họ tên" required />
      <input type="number" v-model.number="student.diem1" class="form-control mb-2" placeholder="Toán" min="0" max="10" required />
      <input type="number" v-model.number="student.diem2" class="form-control mb-2" placeholder="Lý" min="0" max="10" required />
      <input type="number" v-model.number="student.diem3" class="form-control mb-2" placeholder="Hóa" min="0" max="10" required />
      <input type="date" v-model="student.dob" class="form-control mb-2" required />
      <button type="submit" class="btn btn-success me-2">{{ isEditing ? 'Cập nhật' : 'Thêm' }}</button>
      <button type="button" class="btn btn-secondary" @click="resetForm" v-if="isEditing">Hủy</button>
    </form>

    <table class="table table-bordered">
      <thead>
        <tr>
          <th>Họ tên</th>
          <th>Toán</th>
          <th>Lý</th>
          <th>Hóa</th>
          <th>Điểm TB</th>
          <th>Xếp loại</th>
          <th>Ngày sinh</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(hs, index) in students" :key="index">
          <td>{{ hs.name }}</td>
          <td>{{ hs.diem1 }}</td>
          <td>{{ hs.diem2 }}</td>
          <td>{{ hs.diem3 }}</td>
          <td>{{ tinhDiemTB(hs).toFixed(2) }}</td>
          <td>{{ classify(tinhDiemTB(hs)) }}</td>
          <td>{{ hs.dob }}</td>
          <td>
            <button class="btn btn-warning btn-sm me-2" @click="editStudent(index)">Sửa</button>
            <button class="btn btn-danger btn-sm" @click="deleteStudent(index)">Xóa</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const student = ref({
  name: '',
  diem1: null,
  diem2: null,
  diem3: null,
  dob: ''
})

const students = ref([])
const isEditing = ref(false)
const editIndex = ref(null)

function tinhDiemTB(hs) {
  return (hs.diem1 + hs.diem2 + hs.diem3) / 3
}

function classify(score) {
  if (score < 5) return 'Yếu'
  if (score <= 6.5) return 'Trung bình'
  if (score <= 8) return 'Khá'
  if (score < 9) return 'Giỏi'
  return 'Xuất sắc'
}

function submitForm() {
  if (isEditing.value) {
    students.value[editIndex.value] = { ...student.value }
  } else {
    students.value.push({ ...student.value })
  }
  resetForm()
}

function editStudent(index) {
  student.value = { ...students.value[index] }
  isEditing.value = true
  editIndex.value = index
}

function deleteStudent(index) {
  students.value.splice(index, 1)
  resetForm()
}

function resetForm() {
  student.value = {
    name: '',
    diem1: null,
    diem2: null,
    diem3: null,
    dob: ''
  }
  isEditing.value = false
  editIndex.value = null
}
</script>
