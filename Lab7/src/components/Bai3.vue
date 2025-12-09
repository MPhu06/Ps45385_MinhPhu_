<template>
  <div class="registration-layout">

    <div class="form-container">
      <h2>Form Đăng Ký</h2>
      <form @submit.prevent="register">

        <div class="form-group">
          <label for="name">Họ tên:</label>
          <input type="text" id="name" v-model="formData.name">
        </div>

        <div class="form-group">
          <label for="email">Email:</label>
          <input type="email" id="email" v-model="formData.email">
        </div>

        <div class="form-group">
          <label for="password">Mật khẩu:</label>
          <input type="password" id="password" v-model="formData.password" placeholder="***">
        </div>

        <div class="form-group">
          <label for="dob">Ngày sinh:</label>
          <input type="date" id="dob" v-model="formData.dob">
        </div>

        <div class="form-group-inline">
          <label>Giới tính:</label>
          <label><input type="radio" value="Nam" v-model="formData.gender">Nam</label>
          <label><input type="radio" value="Nữ" v-model="formData.gender">Nữ</label>
          <label><input type="radio" value="Khác" v-model="formData.gender">Khác</label>
        </div>

        <div class="form-group-inline">
          <label>Ngôn ngữ:</label>
          <label><input type="checkbox" value="Tiếng Việt" v-model="formData.languages">Tiếng Việt</label>
          <label><input type="checkbox" value="Tiếng Anh" v-model="formData.languages">Tiếng Anh</label>
          <label><input type="checkbox" value="Tiếng Nhật" v-model="formData.languages">Tiếng Nhật</label>
        </div>

        <button type="submit" class="submit-button">Đăng ký</button>
      </form>
    </div>

    <div class="info-container">
      <h2>Thông tin đã đăng ký</h2>
      <div class="info-details">
        <p><strong>Họ tên:</strong> {{ registeredInfo.name }}</p>
        <p><strong>Email:</strong> {{ registeredInfo.email }}</p>
        <p><strong>Ngày sinh:</strong> {{ formatDob(registeredInfo.dob) }}</p>
        <p><strong>Giới tính:</strong> {{ registeredInfo.gender }}</p>
        <p><strong>Ngôn ngữ:</strong> {{ registeredInfo.languages.join(', ') }}</p>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue';


const formData = ref({
  name: 'Tèo',
  email: 'tien@gmail.com',
  password: '***',
  dob: '2024-08-30',
  gender: 'Nam',
  languages: ['Tiếng Việt', 'Tiếng Anh']
});


const registeredInfo = ref({
  name: '',
  email: '',
  dob: '',
  gender: '',
  languages: []
});


const register = () => {

  registeredInfo.value = { ...formData.value };


  alert('Đăng ký thành công!');
};


const formatDob = (dateString) => {
  if (!dateString) return '';
  try {
    const parts = dateString.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateString;
  } catch (e) {
    return dateString;
  }
};
</script>

<style scoped>
.registration-layout {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding: 20px;
  font-family: Arial, sans-serif;
  max-width: 900px;
  margin: 0 auto;
}

h2 {
  font-size: 1.8em;
  margin-bottom: 20px;
  border-bottom: 1px solid #ccc;
  padding-bottom: 5px;
}

.form-container,
.info-container {
  width: 45%;
  padding: 15px;
}


.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
}

.form-group input[type="text"],
.form-group input[type="email"],
.form-group input[type="password"],
.form-group input[type="date"] {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  box-sizing: border-box;
}


.form-group-inline {

  display: flex;

  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 15px;
}

.form-group-inline label:first-child {

  font-weight: bold;
  margin-right: 20px;

  flex-shrink: 0;
}

.form-group-inline label {

  margin-right: 10px;

  display: inline-flex;
  align-items: center;
}

.form-group-inline input[type="checkbox"] {
  margin-right: 5px;
}

.submit-button {
  background-color: #007bff;
  color: white;
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1em;
  margin-top: 10px;
}


.info-details p {
  margin-bottom: 10px;
  line-height: 1.5;
}

.info-details strong {
  display: inline-block;
  min-width: 100px;
}
</style>