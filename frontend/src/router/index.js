import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'

import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Search from '../views/Search.vue'
import Booking from '../views/Booking.vue'
import MyBookings from '../views/MyBookings.vue'
import AdminFlights from '../views/AdminFlights.vue'
import AdminAircrafts from '../views/AdminAircrafts.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login, meta: { requiresGuest: true } },
  { path: '/register', component: Register, meta: { requiresGuest: true } },
  { path: '/search', component: Search, meta: { requiresAuth: true } },
  { path: '/booking/:id', component: Booking, meta: { requiresAuth: true } },
  { path: '/my', component: MyBookings, meta: { requiresAuth: true } },
  { path: '/admin/flights', component: AdminFlights, meta: { requiresAuth: true, requiresAdmin: true } },
  { path: '/admin/aircrafts', component: AdminAircrafts, meta: { requiresAuth: true, requiresAdmin: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  // Initialize auth on app load
  if (!authStore.initialized) {
    console.log('Initializing auth...')
    await authStore.initAuth()
  }
  
  const isAuthenticated = !!authStore.token
  const isAdmin = authStore.user?.role?.toUpperCase() === 'ADMIN'
  
  console.log('Route guard check:', {
    path: to.path,
    requiresAuth: to.meta.requiresAuth,
    requiresAdmin: to.meta.requiresAdmin,
    isAuthenticated,
    isAdmin,
    userRole: authStore.user?.role,
    user: authStore.user
  })

  if (to.meta.requiresAuth && !isAuthenticated) {
    console.log('Redirecting to login - not authenticated')
    next('/login')
  } else if (to.meta.requiresGuest && isAuthenticated) {
    console.log('Redirecting to search - already authenticated')
    next('/search')
  } else if (to.meta.requiresAdmin && !isAdmin) {
    console.log('Redirecting to search - not admin')
    next('/search')
  } else {
    next()
  }
})

export default router
