// /src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import AppWelcome from '../components/AppWelcome.vue'
import Moscow from '../views/Moscow.vue'
import LocationDetailMoscow from '../views/local/LocationDetailMoscow.vue'
const routes = [
  { path: '/', name: 'welcome', component: AppWelcome },
  { path: '/main', name: 'main', component: Moscow },
  { path: '/moscow/location/:id', name: 'LocationDetailMoscow', component: LocationDetailMoscow, props: true },
]




const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
