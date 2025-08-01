import './assets/main.css'

import { createApp } from 'vue'

import App from './App.vue'
import router from './router'

// Ensure auth store is initialized before app mounts
import authStore from './stores/auth.js'

const app = createApp(App)

app.use(router)

app.mount('#app')
