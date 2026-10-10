<template>
  <div class="admin-container">
    <div class="admin-wrapper">
      <h2>Admin: Manage Aircraft</h2>

      <div class="form-section">
        <h3>Add New Aircraft</h3>
        <form @submit.prevent="createAircraft" class="admin-form">
          <div class="form-group">
            <label for="model">Aircraft Model</label>
            <input 
              id="model"
              v-model="model" 
              placeholder="e.g., Boeing 737, Airbus A320"
              type="text"
              required
            />
            <small>Enter the aircraft model name</small>
          </div>

          <div class="form-group">
            <label for="seats">Number of Seats</label>
            <input 
              id="seats"
              v-model.number="seats" 
              type="number"
              placeholder="e.g., 180"
              min="1"
              required
            />
            <small>Enter the total number of passenger seats</small>
          </div>

          <button class="btn-book" type="submit">Add Aircraft</button>
        </form>

        <!-- feedback messages -->
        <div v-if="successMessage" class="success-message">{{ successMessage }}</div>
        <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>

        <hr style="margin: 2rem 0; border: none; border-top: 1px solid #e5e7eb;">

        <h3>Existing Aircraft</h3>
        <div class="aircrafts-list">
          <div v-if="aircrafts.length === 0" class="no-aircrafts">
            No aircrafts added yet.
          </div>
          <div v-else>
            <table class="aircrafts-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Model</th>
                  <th>Seats</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="aircraft in aircrafts" :key="aircraft.id">
                  <td>{{ aircraft.id }}</td>
                  <td>{{ aircraft.model }}</td>
                  <td>{{ aircraft.seats }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import { useFlightsStore } from '../stores/flights.store'
import api from '../api/axios'

const model = ref('')
const seats = ref(0)
const aircrafts = ref([])
const store = useFlightsStore()

// админ-панель — управление самолётами
// сообщения обратной связи
const successMessage = ref('')
const errorMessage = ref('')

// загрузить список самолётов
onMounted(async () => {
  await loadAircrafts()
})

// запрос списка самолётов с сервера
const loadAircrafts = async () => {
  try {
    const res = await api.get('/aircrafts')
    aircrafts.value = res.data
  } catch (err) {
    console.error('Error loading aircrafts:', err)
    errorMessage.value = 'Failed to load aircrafts.'
  }
}

// добавить новый самолёт
const createAircraft = async () => {
  successMessage.value = ''
  errorMessage.value = ''
  try {
    await api.post('/aircrafts', { 
      model: model.value, 
      seats: seats.value 
    })
    // обновить список
    await loadAircrafts()
    // сброс формы
    model.value = ''
    seats.value = 0
    successMessage.value = ' Aircraft added successfully!'
  } catch (err) {
    console.error('Error creating aircraft:', err)
    // обработка ошибки от axios
    if (err.response?.data?.message) {
      errorMessage.value = ` ${err.response.data.message}`
    } else {
      errorMessage.value = ' Failed to add aircraft. Please check input values.'
    }
  }
}
</script>

<style scoped>
.admin-container { background: #f3f4f6; padding: 2rem 0; }
.admin-wrapper { max-width: 600px; margin: 0 auto; padding: 0 2rem; }

h2 { margin-bottom: 2rem; color: #1f2937; font-size: 1.875rem; }
h3 { font-size: 1.25rem; color: #374151; margin-bottom: 1.5rem; }

.form-section { background: white; padding: 2rem; border-radius: 0.75rem; border: 1px solid #e5e7eb; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
.admin-form { display: flex; flex-direction: column; gap: 1.5rem; }

/* form-group, label, inputs are defined globally in src/style.css */
/* removed empty rules to avoid lint warnings */

small { font-size: 0.8rem; color: var(--gray-text); }

.no-aircrafts { padding: 1rem; color: var(--gray-text); text-align: center; }

.aircrafts-table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
.aircrafts-table thead { background: #f3f4f6; }
.aircrafts-table th { padding: 0.75rem; text-align: left; font-weight: 600; color: #374151; border-bottom: 2px solid #e5e7eb; }
.aircrafts-table td { padding: 0.75rem; border-bottom: 1px solid #e5e7eb; color: #4b5563; }
.aircrafts-table tbody tr:hover { background: #f9fafb; }

@media (max-width: 768px) {
  .admin-container { padding: 1rem 0; }
  .admin-wrapper { padding: 0 1rem; }
  .form-section { padding: 1.5rem; }
  .aircrafts-table { font-size: 0.9rem; }
  .aircrafts-table th, .aircrafts-table td { padding: 0.5rem; }
}

.success-message { margin-top: 1rem; color: #16a34a; font-weight: 600; }
.error-message { margin-top: 1rem; color: #dc2626; font-weight: 600; }
</style>
