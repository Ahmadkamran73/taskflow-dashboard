<script setup>
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'
import authStore from './stores/auth.js'

const route = useRoute()

// Use computed to ensure reactivity - access .value for refs
const isLoading = computed(() => authStore.isLoading.value)
const isAuthenticated = computed(() => authStore.isAuthenticated.value)
const user = computed(() => authStore.user.value)

// Show navbar on all pages
const showNavbar = computed(() => true)
</script>

<template>
  <div id="app">
    <div v-if="isLoading" class="loading">
      <div class="loading-spinner"></div>
      <p>Loading...</p>
    </div>
    <div v-else>
      <Navbar />
      <main class="main-content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  margin: 0;
  padding: 0;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  min-height: calc(100vh - 70px);
}

.main-content.no-navbar {
  min-height: 100vh;
}

.loading {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f8f9fa;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #007bff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading p {
  color: #666;
  font-size: 16px;
}
</style>
