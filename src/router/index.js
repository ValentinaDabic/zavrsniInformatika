import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import History from '../views/History.vue'
import Modern from '../views/Modern.vue'
import Philosophy from '../views/Philosophy.vue'
import Experiments from '../views/Experiments.vue'
import Data from '../views/Data.vue' // ➜ dodano

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/povijest', name: 'History', component: History },
  { path: '/suvremena', name: 'Modern', component: Modern },
  { path: '/filozofija', name: 'Philosophy', component: Philosophy },
  { path: '/eksperimenti', name: 'Experiments', component: Experiments },
  { path: '/data', name: 'Data', component: Data }, // ➜ dodano
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
