<template>
  <div class="auth-wrapper">
    <div class="auth-box">
      <div class="auth-header">
        <h1 class="brand">AirHead</h1>
        <h2>Регистрация</h2>
        <p class="subtitle">Создайте аккаунт, чтобы бронировать рейсы</p>
      </div>

      <form @submit.prevent="register" class="auth-form">
        <div class="form-row">
          <div class="form-group">
            <label for="firstName">Имя</label>
            <input id="firstName" v-model="firstName" type="text" required />
          </div>

          <div class="form-group">
            <label for="lastName">Фамилия</label>
            <input id="lastName" v-model="lastName" type="text" required />
          </div>
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input id="email" v-model="email" type="email" placeholder="you@example.com" required />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="password">Пароль</label>
            <input id="password" v-model="password" type="password" required />
          </div>

          <div class="form-group">
            <label for="confirmPassword">Подтвердите пароль</label>
            <input id="confirmPassword" v-model="confirmPassword" type="password" required />
          </div>
        </div>

        <button type="submit" :disabled="loading" class="btn-book">
          {{ loading ? 'Загрузка...' : 'Зарегистрироваться' }}
        </button>
      </form>

      <p v-if="error" class="error-message">⚠️ {{ error }}</p>

      <div class="auth-footer">
        <p>Уже есть аккаунт? <router-link to="/login" class="link-primary">Войти</router-link></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'

const router = useRouter()
const auth = useAuthStore()

// страница регистрации

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const loading = ref(false)

// регистрация пользователя
const register = async () => {
  error.value = ''

  if (password.value !== confirmPassword.value) {
    error.value = 'Пароли не совпадают'
    return
  }

  if (password.value.length < 6) {
    error.value = 'Пароль должен быть минимум 6 символов'
    return
  }

  loading.value = true
  try {
    await auth.register(email.value, password.value, firstName.value, lastName.value)
    router.push('/search')
  } catch (e) {
    console.error('Registration error:', e)
    error.value = e.response?.data?.message || 'Ошибка регистрации'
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
  max-width: 500px;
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

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-weight: 500;
  color: #374151;
  font-size: 0.9rem;
}

.error-message {
  background: #fee2e2;
  color: #991b1b;
  padding: 1rem;
  border-radius: 0.5rem;
  margin: 0;
  font-size: 0.9rem;
  border-left: 4px solid #ef4444;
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

  .form-row {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }

  .auth-form {
    gap: 1rem;
  }
}
</style>
