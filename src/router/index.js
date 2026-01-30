import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ActivitiesView from '@/views/ActivitiesView.vue'
import WorkoutView from '@/views/WorkoutView.vue'
import StatisticsView from '@/views/StatisticsView.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/activities',
      name: 'activities',
      component: ActivitiesView
    },
    {
      path: '/newworkout',
      name: 'newworkout',
      component: WorkoutView
    },
    {
      path: '/statistics',
      name: 'statistics',
      component: StatisticsView
    }
  ],
})

export default router
