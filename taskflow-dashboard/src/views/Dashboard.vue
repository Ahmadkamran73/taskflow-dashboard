<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <h1>TaskFlow Dashboard</h1>
      <div class="user-info">
        <span v-if="user">Welcome, {{ user.displayName || user.email }}</span>
        <button @click="showTaskForm = true" class="btn-add-task">
          + Add New Task
        </button>
      </div>
    </div>

    <div class="dashboard-content">
      <div class="stats-cards">
        <div class="stat-card">
          <h3>Total Tasks</h3>
          <p class="stat-number">{{ totalTasks }}</p>
        </div>
        <div class="stat-card">
          <h3>Pending</h3>
          <p class="stat-number pending">{{ pendingTasks }}</p>
        </div>
        <div class="stat-card">
          <h3>In Progress</h3>
          <p class="stat-number in-progress">{{ inProgressTasks }}</p>
        </div>
        <div class="stat-card">
          <h3>Completed</h3>
          <p class="stat-number completed">{{ completedTasks }}</p>
        </div>
      </div>

      <div class="task-section">
        <TaskList 
          :tasks="tasks" 
          @edit-task="editTask"
          @delete-task="deleteTask"
        />
      </div>
    </div>

    <!-- Task Form Modal -->
    <div v-if="showTaskForm" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <TaskForm 
          :task="editingTask"
          @submit="handleTaskSubmit"
          @cancel="closeModal"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { auth, db } from '../../firebase/firebaseConfig'
import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  onSnapshot,
  orderBy,
  Timestamp
} from 'firebase/firestore'
import TaskList from '../components/TaskList.vue'
import TaskForm from '../components/TaskForm.vue'
import authStore from '../stores/auth.js'

const router = useRouter()
const tasks = ref([])
const showTaskForm = ref(false)
const editingTask = ref(null)
let unsubscribeTasks = null // Store the unsubscribe function

// Use computed to access auth store ref values
const user = computed(() => authStore.user.value)
const isAuthenticated = computed(() => authStore.isAuthenticated.value)

// Computed properties for statistics
const totalTasks = computed(() => tasks.value.length)
const pendingTasks = computed(() => tasks.value.filter(task => task.status === 'pending').length)
const inProgressTasks = computed(() => tasks.value.filter(task => task.status === 'in-progress').length)
const completedTasks = computed(() => tasks.value.filter(task => task.status === 'completed').length)

onMounted(() => {
  // Check if user is authenticated
  if (isAuthenticated.value && user.value) {
    loadTasks(user.value.uid)
  } else {
    router.push('/login')
  }
})

const loadTasks = (userId) => {
  try {
    // Clean up existing listener
    if (unsubscribeTasks) {
      unsubscribeTasks()
    }

    const tasksQuery = query(
      collection(db, 'tasks'),
      where('userId', '==', userId)
    )

    unsubscribeTasks = onSnapshot(tasksQuery, (snapshot) => {
      try {
        tasks.value = snapshot.docs.map(doc => {
          const data = doc.data()
          return {
            id: doc.id,
            title: data.title || '',
            description: data.description || '',
            status: data.status || 'pending',
            dueDate: data.dueDate ? (data.dueDate.toDate ? data.dueDate.toDate() : data.dueDate) : null,
            userId: data.userId,
            createdAt: data.createdAt ? (data.createdAt.toDate ? data.createdAt.toDate() : data.createdAt) : new Date(),
            updatedAt: data.updatedAt ? (data.updatedAt.toDate ? data.updatedAt.toDate() : data.updatedAt) : new Date()
          }
        }).sort((a, b) => {
          // Sort by createdAt in descending order (newest first)
          const dateA = a.createdAt instanceof Date ? a.createdAt : new Date(a.createdAt)
          const dateB = b.createdAt instanceof Date ? b.createdAt : new Date(b.createdAt)
          return dateB.getTime() - dateA.getTime()
        })
      } catch (error) {
        console.error('Error processing tasks snapshot:', error)
        tasks.value = []
      }
    }, (error) => {
      console.error('Error loading tasks:', error)
      // If there's an index error, try a simpler query
      if (error.code === 'failed-precondition') {
        loadTasksWithoutIndex(userId)
      }
    })
  } catch (error) {
    console.error('Error setting up tasks listener:', error)
    tasks.value = []
  }
}

// Fallback function for when index is not available
const loadTasksWithoutIndex = (userId) => {
  try {
    // Clean up existing listener
    if (unsubscribeTasks) {
      unsubscribeTasks()
    }

    const tasksQuery = query(
      collection(db, 'tasks'),
      where('userId', '==', userId)
    )

    unsubscribeTasks = onSnapshot(tasksQuery, (snapshot) => {
      try {
        tasks.value = snapshot.docs.map(doc => {
          const data = doc.data()
          return {
            id: doc.id,
            title: data.title || '',
            description: data.description || '',
            status: data.status || 'pending',
            dueDate: data.dueDate ? (data.dueDate.toDate ? data.dueDate.toDate() : data.dueDate) : null,
            userId: data.userId,
            createdAt: data.createdAt ? (data.createdAt.toDate ? data.createdAt.toDate() : data.createdAt) : new Date(),
            updatedAt: data.updatedAt ? (data.updatedAt.toDate ? data.updatedAt.toDate() : data.updatedAt) : new Date()
          }
        })
        // Note: No sorting here to avoid index requirement
      } catch (error) {
        console.error('Error processing tasks snapshot (fallback):', error)
        tasks.value = []
      }
    }, (error) => {
      console.error('Error loading tasks (fallback):', error)
      tasks.value = []
    })
  } catch (error) {
    console.error('Error setting up fallback tasks listener:', error)
    tasks.value = []
  }
}

const editTask = (task) => {
  editingTask.value = task
  showTaskForm.value = true
}

const deleteTask = async (taskId) => {
  try {
    if (!user.value) {
      alert('Please log in to perform this action.')
      return
    }
    
    await deleteDoc(doc(db, 'tasks', taskId))
  } catch (error) {
    console.error('Error deleting task:', error)
    alert('Error deleting task. Please try again.')
  }
}

const handleTaskSubmit = async (taskData) => {
  try {
    if (!user.value) {
      alert('Please log in to perform this action.')
      return
    }

    // Validate and prepare task data
    const taskToSave = {
      title: taskData.title?.trim() || '',
      description: taskData.description?.trim() || '',
      status: taskData.status || 'pending',
      updatedAt: Timestamp.now()
    }

    // Handle dueDate conversion
    if (taskData.dueDate) {
      try {
        if (taskData.dueDate instanceof Date) {
          taskToSave.dueDate = Timestamp.fromDate(taskData.dueDate)
        } else if (typeof taskData.dueDate === 'string') {
          taskToSave.dueDate = Timestamp.fromDate(new Date(taskData.dueDate))
        } else if (taskData.dueDate && taskData.dueDate.toDate) {
          // If it's already a Firestore timestamp
          taskToSave.dueDate = taskData.dueDate
        }
      } catch (dateError) {
        console.error('Error converting dueDate:', dateError)
        taskToSave.dueDate = null
      }
    }

    if (editingTask.value) {
      // Update existing task
      const taskRef = doc(db, 'tasks', taskData.id)
      await updateDoc(taskRef, taskToSave)
    } else {
      // Add new task
      await addDoc(collection(db, 'tasks'), {
        ...taskToSave,
        userId: user.value.uid,
        createdAt: Timestamp.now()
      })
    }
    closeModal()
  } catch (error) {
    console.error('Error saving task:', error)
    alert('Error saving task. Please try again.')
  }
}

const closeModal = () => {
  showTaskForm.value = false
  editingTask.value = null
}
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  width: 100%;
  background: #f8f9fa;
  display: flex;
  flex-direction: column;
}

.dashboard-header {
  background: white;
  padding: 30px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.dashboard-header h1 {
  margin: 0;
  color: #2c3e50;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-info span {
  color: #666;
  font-size: 14px;
}

.btn-add-task {
  background: #007bff;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
}

.btn-add-task:hover {
  background: #0056b3;
}

.dashboard-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px;
  flex: 1;
  width: 100%;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.stat-card h3 {
  margin: 0 0 10px 0;
  color: #666;
  font-size: 14px;
  text-transform: uppercase;
}

.stat-number {
  margin: 0;
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
}

.stat-number.pending {
  color: #856404;
}

.stat-number.in-progress {
  color: #0c5460;
}

.stat-number.completed {
  color: #155724;
}

.task-section {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 100%;
}

/* Modal styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 8px;
  max-width: 90vw;
  max-height: 90vh;
  overflow-y: auto;
}

@media (max-width: 768px) {
  .dashboard-header {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
  
  .user-info {
    flex-direction: column;
    gap: 10px;
  }
  
  .stats-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style> 