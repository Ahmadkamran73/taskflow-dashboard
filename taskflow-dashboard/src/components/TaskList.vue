<template>
  <div class="task-list">
    <h2>Tasks</h2>
    <div v-if="tasks.length === 0" class="empty-state">
      <p>No tasks yet. Create your first task to get started!</p>
    </div>
    <div v-else class="task-grid">
      <div v-for="task in tasks" :key="task.id" class="task-card">
        <h3>{{ task.title }}</h3>
        <p>{{ task.description }}</p>
        <div class="task-meta">
          <span class="status" :class="task.status">{{ task.status }}</span>
          <span class="due-date">{{ formatDate(task.dueDate) }}</span>
        </div>
        <div class="task-actions">
          <button @click="editTask(task)" class="btn-edit">Edit</button>
          <button @click="deleteTask(task.id)" class="btn-delete">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  tasks: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['edit-task', 'delete-task'])

const formatDate = (dateString) => {
  if (!dateString) return 'No due date'
  
  try {
    const date = dateString instanceof Date ? dateString : new Date(dateString)
    if (isNaN(date.getTime())) return 'Invalid date'
    return date.toLocaleDateString()
  } catch (error) {
    return 'Invalid date'
  }
}

const editTask = (task) => {
  emit('edit-task', task)
}

const deleteTask = (taskId) => {
  if (confirm('Are you sure you want to delete this task?')) {
    emit('delete-task', taskId)
  }
}
</script>

<style scoped>
.task-list {
  padding: 20px;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #666;
}

.empty-state p {
  font-size: 18px;
  margin: 0;
}

.task-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.task-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.task-card h3 {
  margin: 0 0 10px 0;
  color: #2c3e50;
}

.task-card p {
  color: #666;
  margin: 0 0 15px 0;
  line-height: 1.5;
}

.task-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.status {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
  text-transform: uppercase;
}

.status.pending {
  background: #fff3cd;
  color: #856404;
}

.status.in-progress {
  background: #d1ecf1;
  color: #0c5460;
}

.status.completed {
  background: #d4edda;
  color: #155724;
}

.due-date {
  font-size: 12px;
  color: #666;
}

.task-actions {
  display: flex;
  gap: 10px;
}

.btn-edit, .btn-delete {
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.btn-edit {
  background: #007bff;
  color: white;
}

.btn-delete {
  background: #dc3545;
  color: white;
}

.btn-edit:hover {
  background: #0056b3;
}

.btn-delete:hover {
  background: #c82333;
}
</style> 