import { ref } from 'vue'
import { auth } from '../../firebase/firebaseConfig'
import { onAuthStateChanged, signOut } from 'firebase/auth'

// Create a reactive auth store
export const useAuthStore = () => {
  const user = ref(null)
  const isAuthenticated = ref(false)
  const isLoading = ref(true)

  // Initialize auth state
  const initAuth = () => {
    // Check if auth is properly initialized
    if (!auth) {
      console.error('Auth is not initialized!')
      isLoading.value = false
      return
    }

    // Set up the auth state listener
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      user.value = currentUser
      isAuthenticated.value = !!currentUser
      isLoading.value = false
    }, (error) => {
      console.error('Auth store error:', error)
      isLoading.value = false
    })

    // Return unsubscribe function for cleanup
    return unsubscribe
  }

  // Logout function
  const logout = async () => {
    try {
      await signOut(auth)
      user.value = null
      isAuthenticated.value = false
    } catch (error) {
      console.error('Logout failed:', error)
      throw error
    }
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    initAuth,
    logout
  }
}

// Create a singleton instance
const authStore = useAuthStore()

// Initialize auth immediately
authStore.initAuth()

export default authStore 