import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import NewPost from '../pages/NewPost.vue'
import Profile from '../pages/Profile.vue'
import PostDetail from '../pages/PostDetail.vue'
import EditPost from '../pages/EditPost.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/register', component: Register },

  {
    path: '/post/new',
    component: NewPost,
    meta: { requiresAuth: true }
  },

  {
    path: '/profile',
    component: Profile,
    meta: { requiresAuth: true }
  },

  {
    path: '/post/:id',
    component: PostDetail
  },
  {
  path: "/post/edit/:id",
  component: () => import("../pages/EditPost.vue"),
  meta: { requiresAuth: true }
}

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// ===== ROUTE GUARD =====
router.beforeEach((to, from, next) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (to.meta.requiresAuth && !user) {
    alert("Bạn cần đăng nhập để tiếp tục!");
    return next("/login");
  }

  next();
});

export default router;
