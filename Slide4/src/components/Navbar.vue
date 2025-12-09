<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
    <a class="navbar-brand" href="#">BlogApp</a>
    <div class="collapse navbar-collapse">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><router-link to="/login" class="nav-link">Login</router-link></li>
        <li class="nav-item"><router-link to="/register" class="nav-link">Register</router-link></li>
        <li class="nav-item"><router-link to="/profile" class="nav-link">Profile</router-link></li>
      </ul>
    </div>
  </nav>
</template>
