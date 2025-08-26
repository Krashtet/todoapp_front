import { createRouter, createWebHistory } from 'vue-router'
import TasksView from '../views/TaskView.vue'
import ProfileView from '../views/ProfileView.vue'

const routes = [
  {
     path: '/',
     name: 'home', 
     component: TasksView,
  },
  {
    path: '/profile',
    name: 'Profile',
    component: ProfileView,
  },
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})