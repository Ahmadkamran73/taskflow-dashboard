<template>
  <nav class="navbar">
    <div class="nav-container">
      <div class="nav-brand">
        <router-link to="/" class="brand-link">
          TaskFlow Dashboard
        </router-link>
      </div>

      <div class="nav-menu">
        <router-link to="/" class="nav-link">
          Home
        </router-link>
        <router-link to="/dashboard" class="nav-link" v-if="isAuthenticated">
          Dashboard
        </router-link>
        <router-link to="/login" class="nav-link" v-if="!isAuthenticated">
          Login
        </router-link>
        <router-link to="/register" class="nav-link" v-if="!isAuthenticated">
          Register
        </router-link>
        <button @click="logout" class="nav-link logout-btn" v-if="isAuthenticated">
          Logout
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import authStore from '../stores/auth.js'

const router = useRouter()

// Use computed to access ref values
const isAuthenticated = computed(() => authStore.isAuthenticated.value)

const logout = async () => {
  try {
    await authStore.logout()
    router.push('/login')
  } catch (error) {
    console.error('Logout failed:', error)
  }
}
</script>

<style scoped>
.navbar {
  background: #2c3e50;
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-brand {
  font-size: 1.5rem;
  font-weight: bold;
}

.brand-link {
  color: white;
  text-decoration: none;
}

.brand-link:hover {
  color: #3498db;
}

.nav-menu {
  display: flex;
  gap: 20px;
  align-items: center;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-link.router-link-active {
  background-color: #3498db;
}

.logout-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  color: white;
}

.logout-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

@media (max-width: 768px) {
  .nav-container {
    flex-direction: column;
    gap: 15px;
  }
  
  .nav-menu {
    gap: 10px;
  }
}
</style> 