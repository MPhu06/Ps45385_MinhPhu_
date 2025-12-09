import { createApp, reactive } from 'vue';
import App from './App.vue';
import router from './router';

export const store = reactive({
  isAuthenticated: false,
  user: { name: 'Guest', email: '' },
});

createApp(App).provide('store', store).use(router).mount('#app');
