import { createRouter, createWebHistory } from 'vue-router';
import Home from '../components/Home.vue';
import Login from '../components/Login.vue';
import Register from '../components/Register.vue';
import Posts from '../components/Posts.vue';
import PostForm from '../components/PostForm.vue';
import PostDetail from '../components/PostDetail.vue';
import Profile from '../components/Profile.vue';
import { store } from '../main';

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/login', name: 'login', component: Login },
  { path: '/register', name: 'register', component: Register },
  { path: '/posts', name: 'posts', component: Posts },
  { path: '/posts/new', name: 'post-new', component: PostForm, meta: { requiresAuth: true } },
  { path: '/posts/:id', name: 'post-detail', component: PostDetail, props: true },
  { path: '/profile', name: 'profile', component: Profile, meta: { requiresAuth: true } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !store.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }
});

export default router;
