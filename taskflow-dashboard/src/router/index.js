import { createRouter, createWebHistory } from 'vue-router'
import authStore from '../stores/auth.js'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/Dashboard.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/Register.vue'),
    },
  ],
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  
  if (requiresAuth) {
    if (!authStore.isLoading.value) {
      if (authStore.isAuthenticated.value) {
        next()
      } else {
        next('/login')
      }
    } else {
      // Wait for auth to be ready
      const checkAuth = () => {
        if (!authStore.isLoading.value) {
          if (authStore.isAuthenticated.value) {
            next()
          } else {
            next('/login')
          }
        } else {
          setTimeout(checkAuth, 50)
        }
      }
      checkAuth()
    }
  } else {
    next()
  }
})

export default router
