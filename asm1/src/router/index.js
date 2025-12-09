import { createRouter, createWebHistory } from 'vue-router';
import Home from '../components/Home.vue';
import Login from '../components/login.vue';
import Register from '../components/Register.vue';
import Posts from '../components/Posts.vue';
import PostForm from '../components/DangBai.vue';
import PostDetail from '../components/ChiTietBaiViet1.vue';
import Profile from '../components/ThongTinNhom.vue';
import { store } from '../main';

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: login },
  { path: '/register', component: Register },
  { path: '/posts', component: Posts },
  { path: '/posts/new', component: PostForm, meta: { requiresAuth: true } },
  { path: '/posts/:id', component: PostDetail, props: true },
  { path: '/profile', component: Profile, meta: { requiresAuth: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !store.isAuthenticated) {
    return { path: '/login', query: { redirect: to.fullPath } };
  }
});

export default router;
