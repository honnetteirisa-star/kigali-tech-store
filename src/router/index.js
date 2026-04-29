import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Products from '../views/Products.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/products', component: Products }
]

export default createRouter({
  history: createWebHistory(),
  routes
})


 