import { createRouter, createWebHistory } from 'vue-router';
import Register from './pages/Register.vue';
import MessageDemo from './pages/MessageDemo.vue';
import ModalDemo from './pages/ModalDemo.vue';

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'register', component: Register },
    { path: '/message', name: 'message-demo', component: MessageDemo },
    { path: '/modal', name: 'modal-demo', component: ModalDemo },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
});
