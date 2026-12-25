import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/topics',
      component: () => import('../views/TopicsView.vue'),
    },
    {
      path: '/topics/:id',
      component: () => import('../views/LessonView.vue'),
    },
  ],
})

export default router
