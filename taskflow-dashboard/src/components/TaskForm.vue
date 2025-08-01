<template>
  <div class="task-form">
    <h2>{{ isEditing ? 'Edit Task' : 'Create New Task' }}</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="title">Title</label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          required
          placeholder="Enter task title"
        />
      </div>

      <div class="form-group">
        <label for="description">Description</label>
        <textarea
          id="description"
          v-model="form.description"
          rows="4"
          placeholder="Enter task description"
        ></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="status">Status</label>
          <select id="status" v-model="form.status">
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div class="form-group">
          <label for="dueDate">Due Date</label>
          <input
            id="dueDate"
            v-model="form.dueDate"
            type="date"
            required
          />
        </div>
      </div>

      <div class="form-actions">
        <button type="button" @click="cancel" class="btn-cancel">
          Cancel
        </button>
        <button type="submit" class="btn-submit">
          {{ isEditing ? 'Update Task' : 'Create Task' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['submit', 'cancel'])

const isEditing = computed(() => !!props.task)

const form = reactive({
  title: '',
  description: '',
  status: 'pending',
  dueDate: ''
})

// Define resetForm function before using it in watch
const resetForm = () => {
  form.title = ''
  form.description = ''
  form.status = 'pending'
  form.dueDate = ''
}

// Watch for changes in the task prop and update form accordingly
watch(() => props.task, (newTask) => {
  try {
    if (newTask) {
      // Editing mode - populate form with task data
      form.title = newTask.title || ''
      form.description = newTask.description || ''
      form.status = newTask.status || 'pending'
      // Convert timestamp to date string for input field
      if (newTask.dueDate) {
        const date = newTask.dueDate instanceof Date ? newTask.dueDate : new Date(newTask.dueDate)
        if (!isNaN(date.getTime())) {
          form.dueDate = date.toISOString().split('T')[0]
        } else {
          form.dueDate = ''
        }
      } else {
        form.dueDate = ''
      }
    } else {
      // Create mode - reset form
      resetForm()
    }
  } catch (error) {
    console.error('Error in TaskForm watcher:', error)
    // Fallback to reset form on error
    resetForm()
  }
}, { immediate: true })

const handleSubmit = () => {
  // Validate required fields
  if (!form.title.trim()) {
    alert('Please enter a task title.')
    return
  }

  const taskData = {
    title: form.title.trim(),
    description: form.description.trim(),
    status: form.status || 'pending'
  }
  
  // Handle dueDate conversion
  if (form.dueDate) {
    try {
      const date = new Date(form.dueDate)
      if (!isNaN(date.getTime())) {
        taskData.dueDate = date
      } else {
        taskData.dueDate = null
      }
    } catch (error) {
      console.error('Error converting dueDate:', error)
      taskData.dueDate = null
    }
  } else {
    taskData.dueDate = null
  }
  
  if (isEditing.value) {
    taskData.id = props.task.id
  }
  
  emit('submit', taskData)
}

const cancel = () => {
  resetForm()
  emit('cancel')
}
</script>

<style scoped>
.task-form {
  background: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  margin: 0 auto;
}

.task-form h2 {
  margin: 0 0 30px 0;
  color: #2c3e50;
  text-align: center;
}

.form-group {
  margin-bottom: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #2c3e50;
}

input, textarea, select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-family: inherit;
}

input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

textarea {
  resize: vertical;
  min-height: 80px;
}

.form-actions {
  display: flex;
  gap: 15px;
  justify-content: flex-end;
  margin-top: 30px;
}

.btn-cancel, .btn-submit {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
}

.btn-cancel {
  background: #6c757d;
  color: white;
}

.btn-submit {
  background: #007bff;
  color: white;
}

.btn-cancel:hover {
  background: #5a6268;
}

.btn-submit:hover {
  background: #0056b3;
}
</style> 