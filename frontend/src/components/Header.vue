<template>
  <header class="header">
    <h1 class="logo">AirHead</h1>

    <button class="burger" @click="open = !open">
      ☰
    </button>

    <nav :class="{ open }">
      <router-link to="/search">Search</router-link>
      <router-link to="/my">My Tickets</router-link>
      
      <div v-if="auth.user?.role?.toUpperCase() === 'ADMIN'" class="admin-section">
        <span class="divider"></span>
        <router-link to="/admin/flights" class="admin-link">Admin Flights</router-link>
        <router-link to="/admin/aircrafts" class="admin-link">Admin Aircrafts</router-link>
      </div>

      <div class="auth-section">
        <span class="divider"></span>
        <button v-if="auth.token" class="logout-btn" @click="handleLogout">Logout</button>
        <router-link v-else to="/login" class="login-link">Login</router-link>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'

// компонент шапки сайта, навигация
const router = useRouter()
const auth = useAuthStore()
const open = ref(false)

// обработка выхода (логаут)
const handleLogout = () => {
  auth.logout()
  open.value = false
  router.push('/login')
}
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-bottom: none;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
}

.logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin: 0;
}

nav {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

nav a {
  color: rgba(255, 255, 255, 0.85);
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  transition: all 0.2s;
  font-weight: 500;
  font-size: 0.9rem;
}

nav a:hover {
  background: rgba(255, 255, 255, 0.15);
  color: white;
}

.admin-section,
.auth-section {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.divider {
  width: 1px;
  height: 24px;
  background: rgba(255, 255, 255, 0.3);
  margin: 0 0.25rem;
}

.admin-link {
  color: white;
}

.admin-link:hover {
  background: rgba(255, 255, 255, 0.15);
  color: white;
}

.logout-btn,
.login-link {
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  font-weight: 500;
  font-size: 0.9rem;
}

.logout-btn {
  background: #ef4444;
  color: white;
  border: none;
  transition: background-color 0.2s;
}

.logout-btn:hover {
  background: #dc2626;
}

.login-link {
  color: white;
  background: rgba(255, 255, 255, 0.25);
}

.login-link:hover {
  background: rgba(255, 255, 255, 0.35);
}

.burger {
  display: none;
  font-size: 1.5rem;
  background: none;
  border: none;
  cursor: pointer;
  color: rgb(255, 255, 255);
}

/* 📱 mobile */
@media (max-width: 768px) {
  .header {
    padding: 0.75rem 1rem;
  }

  .logo {
    font-size: 1.25rem;
  }

  nav {
    position: absolute;
    top: 60px;
    right: 0;
    background: white;
    flex-direction: column;
    padding: 1rem;
    display: none;
    min-width: 200px;
    border-left: 1px solid #e5e7eb;
    border-bottom: 1px solid #e5e7eb;
    gap: 0.25rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  nav.open {
    display: flex;
  }

  nav a {
    padding: 0.75rem;
    display: block;
    width: 100%;
    text-align: left;
    color: #000000;
  }
  nav a:hover
  {
    background: #f3f4f6;
    color: #374151;
  }

  .divider {
    height: 1px;
    width: 100%;
    margin: 0.5rem 0;
  }

  .admin-section,
  .auth-section {
    flex-direction: column;
    width: 100%;
    gap: 0;
  }

  .admin-link {
  color: rgb(0, 0, 0);
}

.admin-link:hover {
  background: rgba(255, 255, 255, 0.15);
  color: rgb(114, 114, 114);
      background: #f3f4f6;
}

  .logout-btn,
  .login-link {
    width: 100%;
    text-align: left;
  }

  .burger {
    display: block;
  }
}
</style>
