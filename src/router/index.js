import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Contacts from '../views/Contacts.vue'
import Registration from '../views/Registration.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/contacts', component: Contacts },
  { path: '/registration', component: Registration }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router