<template>
  <div class="auth-wrapper">
    <div class="auth-box">
      <div class="auth-header">
        <h1 class="brand">AirHead</h1>
        <h2>Вход в систему</h2>
        <p class="subtitle">Войдите в свой аккаунт для продолжения</p>
      </div>

      <form @submit.prevent="login" class="auth-form">
        <div class="form-group">
          <label for="email">Email</label>
          <input 
            id="email"
            v-model="email" 
            type="email" 
            placeholder="your@email.com" 
            required 
          />
        </div>

        <div class="form-group">
          <label for="password">Пароль</label>
          <input 
            id="password"
            v-model="password" 
            type="password" 
            placeholder="••••••••" 
            required 
          />
        </div>

        <button type="submit" :disabled="loading" class="btn-book">
          {{ loading ? 'Загрузка...' : 'Войти' }}
        </button>
      </form>

      <p v-if="error" class="error-message">
        ⚠️ {{ error }}
      </p>

      <div class="auth-footer">
        <p>Нет аккаунта? 
          <router-link to="/register" class="link-primary">Создать аккаунт</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'

// страница входа
const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const auth = useAuthStore()

// обработка логина (вход в систему)
const login = async () => {
  error.value = ''
  loading.value = true
  try {
    await auth.login(email.value, password.value)
    router.push('/search')
  } catch (e) {
    console.error('Login error:', e)
    error.value = e.response?.data?.message || 'Ошибка входа'
  } finally {
    loading.value = false
  }
}
</script>
<style scoped>
.auth-wrapper {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  max-width: 450px;
  max-height: 90vh;
  overflow: hidden;
  z-index: 100;
}

.auth-box {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 20px 60px rgba(0,0,0,0.15);
  padding: 3rem 2rem;
  position: relative;
  z-index: 10;
  overflow: hidden;
  max-height: 90vh;
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.brand {
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary);
  margin: 0 0 .5rem 0;
}

h2 {
  font-size: 1.75rem;
  color: #1f2937;
  margin: 0 0 .5rem 0;
  font-weight: 600;
}

.subtitle {
  color: var(--gray-text);
  margin: 0;
  font-size: 0.95rem;
}

 

.error-message {
  margin-top: 1rem;
}

.auth-footer {
  text-align: center;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

.auth-footer p {
  margin: 0;
  color: var(--gray-text);
  font-size: 0.9rem;
}

.link-primary {
  color: var(--primary);
  font-weight: 600;
}

.link-primary:hover {
  color: var(--primary-dark);
  text-decoration: underline;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.1;
  z-index: 1;
}

.decoration-circle-1 {
  width: 300px;
  height: 300px;
  background: white;
  top: -100px;
  right: -50px;
}

.decoration-circle-2 {
  width: 200px;
  height: 200px;
  background: white;
  bottom: -50px;
  left: -100px;
}

@media (max-width: 640px) {
  .auth-box {
    padding: 2rem 1.5rem;
  }

  .brand {
    font-size: 1.75rem;
  }

  h2 {
    font-size: 1.5rem;
  }
}
</style>
