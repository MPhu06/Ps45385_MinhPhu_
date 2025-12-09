import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Profile from '../views/Profile.vue'
import PostList from '../views/PostList.vue'
import PostDetail from '../views/PostDetail.vue'
import PostForm from '../views/PostForm.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/profile', component: Profile },
  { path: '/posts', component: PostList },
  { path: '/posts/:id', component: PostDetail },
  { path: '/new-post', component: PostForm }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
