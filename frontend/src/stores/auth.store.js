import { defineStore } from 'pinia'
import api from '../api/axios'

// стор для аутентификации (логин/регистрация/профиль)
export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: null,
    initialized: false
  }),
  actions: {
    async initAuth() {
      if (this.token && !this.initialized) {
        await this.fetchProfile()
      }
      this.initialized = true
    },
    // вход в систему
    async login(email, password) {
      const res = await api.post('/auth/login', { email, password })
      this.token = res.data.token
      localStorage.setItem('token', res.data.token)
      console.log('Login response:', res.data)
      await this.fetchProfile()
      return res.data
    },
    // регистрация нового пользователя
    async register(email, password, firstName, lastName) {
      const res = await api.post('/auth/register', { 
        email, 
        password, 
        firstName, 
        lastName 
      })
      // Registration returns success message, now login the user
      await this.login(email, password)
      return res.data
    },
    // выход из учётной записи
    async logout() {
      this.token = null
      this.user = null
      this.initialized = false
      localStorage.removeItem('token')
    },
    // получить профиль текущего пользователя
    async fetchProfile() {
      if (!this.token) return
      try {
        const res = await api.get('/auth/profile')
        this.user = res.data
        console.log('Profile fetched successfully:', this.user)
      } catch (err) {
        console.error('Profile fetch error:', err)
        console.error('Error response:', err.response?.data)
      }
    }
  }
})
