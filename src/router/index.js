import { createRouter, createWebHistory } from 'vue-router'
import routeMap from './routeMap'

const router = createRouter({
  scrollBehavior: () => ({ y: 0 }),
  history: createWebHistory(),
  routes: routeMap,
})

export default router
