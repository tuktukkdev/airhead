<script setup>
import { ref, computed, onMounted } from 'vue'
import { useFlightsStore } from '../stores/flights.store'
import { formatDateTime } from '../utils/dateFormat'
import api from '../api/axios'

// страница поиска рейсов
const store = useFlightsStore()
const from = ref('')
const to = ref('')
const date = ref('')
const loading = ref(false)
const error = ref('')
const showFromSuggestions = ref(false)
const showToSuggestions = ref(false)
const airports = ref([])
const upcomingFlights = ref([])
const hasSearched = ref(false)

// загрузка справочных данных (список аэропортов)
onMounted(async () => {
  try {
    const airportsRes = await api.get('/airports/all')
    airports.value = airportsRes.data
  } catch (err) {
    console.error('Error loading data:', err.response?.data || err)
  }
})

// подсказки для поля отправления
const filteredFromSuggestions = computed(() => {
  if (!from.value) return []
  return airports.value.filter(a => 
    a.code.toUpperCase().includes(from.value.toUpperCase()) ||
    a.city.toUpperCase().includes(from.value.toUpperCase()) ||
    a.country.toUpperCase().includes(from.value.toUpperCase())
  ).slice(0, 5)
})

// подсказки для поля назначения
const filteredToSuggestions = computed(() => {
  if (!to.value) return []
  return airports.value.filter(a => 
    a.code.toUpperCase().includes(to.value.toUpperCase()) ||
    a.city.toUpperCase().includes(to.value.toUpperCase()) ||
    a.country.toUpperCase().includes(to.value.toUpperCase())
  ).slice(0, 5)
})

// выбрать аэропорт отправления
const selectFrom = (airport) => {
  from.value = airport.code
  showFromSuggestions.value = false
}

// выбрать аэропорт назначения
const selectTo = (airport) => {
  to.value = airport.code
  showToSuggestions.value = false
}

// закрыть список подсказок с небольшой задержкой
const closeSuggestions = (callback) => {
  setTimeout(() => {
    callback()
  }, 200)
}

// выполнить поиск рейсов
const search = async () => {
  loading.value = true
  error.value = ''
  hasSearched.value = true
  try {
    await store.search({ from: from.value, to: to.value, date: date.value })
  } catch (e) {
    error.value = 'Error searching flights'
  } finally {
    loading.value = false
  }
}

// список рейсов для отображения (результат поиска или предстоящие)
const displayFlights = computed(() => {
  const list = hasSearched.value ? store.flights : upcomingFlights.value
  return list.filter(f => f.Route && f.Route.FromAirport && f.Route.ToAirport)
})

</script>

<template>
  <div class="search-container">
    <h2>Search Flights</h2>

    <div class="search-layout">
      
      <div class="search-sidebar">
        <div class="search-form">
          <h3>Find Flights</h3>

          <div class="form-group">
            <label for="from">From</label>
            <div class="autocomplete-wrapper">
              <input 
                id="from"
                v-model="from" 
                placeholder="Airport code" 
                type="text"
                @focus="showFromSuggestions = true"
                @blur="closeSuggestions(() => showFromSuggestions = false)"
              />
              <div v-if="showFromSuggestions && filteredFromSuggestions.length > 0" class="suggestions">
                <div 
                  v-for="airport in filteredFromSuggestions" 
                  :key="airport.code"
                  class="suggestion-item"
                  @click="selectFrom(airport)"
                >
                  <span class="code">{{ airport.code }}</span>
                  <span class="details">{{ airport.city }}, {{ airport.country }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label for="to">To</label>
            <div class="autocomplete-wrapper">
              <input 
                id="to"
                v-model="to" 
                placeholder="Airport code"
                type="text"
                @focus="showToSuggestions = true"
                @blur="closeSuggestions(() => showToSuggestions = false)"
              />
              <div v-if="showToSuggestions && filteredToSuggestions.length > 0" class="suggestions">
                <div 
                  v-for="airport in filteredToSuggestions" 
                  :key="airport.code"
                  class="suggestion-item"
                  @click="selectTo(airport)"
                >
                  <span class="code">{{ airport.code }}</span>
                  <span class="details">{{ airport.city }}, {{ airport.country }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label for="date">Date</label>
            <input 
              id="date"
              v-model="date" 
              type="date"
            />
          </div>

          <button class="btn-book" @click="search" :disabled="loading">
            {{ loading ? 'Searching...' : 'Search' }}
          </button>

          <div v-if="error" class="error-message">
            ⚠️ {{ error }}
          </div>
        </div>
      </div>

      
      <div class="flights-content">
        <div v-if="loading" class="loading">
          🔄 Loading flights...
        </div>

        <div v-else-if="displayFlights.length === 0" class="no-results">
          <p v-if="hasSearched">No flights found. Try different dates or routes.</p>
          <p v-else>No upcoming flights available.</p>
        </div>

        <div v-else class="flights-table-wrapper">
          <table class="flights-table">
            <thead>
              <tr>
                <th>Route</th>
                <th>Departure</th>
                <th>Arrival</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
                          <tr v-for="flight in displayFlights" :key="flight.id">
              <td class="route-cell">
                <strong>
                  {{ flight.Route?.FromAirport?.code }} → {{ flight.Route?.ToAirport?.code }}
                </strong>
                <span class="city-info">
                  {{ flight.Route?.FromAirport?.City?.name }} → {{ flight.Route?.ToAirport?.City?.name }}
                </span>
              </td>
              <td>{{ formatDateTime(flight.departure_time) }}</td>
              <td>{{ formatDateTime(flight.arrival_time) }}</td>
              <td class="price">${{ flight.price }}</td>
              <td>
                <router-link :to="`/booking/${flight.id}`">
                  <button class="btn-book">Book</button>
                </router-link>
              </td>
            </tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-container {
  min-height: calc(100vh - 140px);
  padding: 2rem;
  background: #f9fafb00;
}

h2 {
  margin-bottom: 2rem;
  color: #1f2937;
}

.search-layout {
  display: flex;
  gap: 2rem;
  margin-top: 2rem;
}

.search-sidebar {
  flex: 0 0 350px;
  position: sticky;
  top: 80px;
  height: fit-content;
  z-index: 5;
}

.autocomplete-wrapper {
  position: relative;
  width: 100%;
}
.search-form {
  
  background: white;
  padding: 1.75rem;
  border-radius: 0.75rem;
  border: 1px solid var(--gray-border);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  overflow: visible;
  position: relative;
}

.search-form h3 {
  margin: 0;
  color: #1f2937;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.flights-content {
  flex: 1;
  min-width: 0;
}

 

.flights-table-wrapper {
  background: white;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.flights-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}

.flights-table thead {
  background: #f3f4f6;
  border-bottom: 2px solid #e5e7eb;
}

.flights-table th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #374151;
}

.flights-table tbody tr {
  border-bottom: 1px solid #e5e7eb;
  transition: background-color 0.2s;
}

.flights-table tbody tr:hover {
  background-color: #f9fafb;
}

.flights-table td {
  padding: 1rem;
  vertical-align: middle;
}

.route-cell {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.route-cell strong {
  color: #667eea;
  font-size: 1rem;
}

.city-info {
  font-size: 0.85rem;
  color: #6b7280;
}

.price {
  font-weight: 600;
  color: #059669;
  font-size: 1rem;
}


a {
  text-decoration: none;
}

@media (max-width: 1024px) {
  .search-layout {
    flex-direction: column;
  }

  .search-sidebar {
    flex: 1;
    position: static;
  }
}

@media (max-width: 768px) {
  .search-container {
    padding: 1rem;
  }

  .search-layout {
    gap: 1.5rem;
  }

  .search-form {
    padding: 1.25rem;
  }

  .flights-table {
    font-size: 0.85rem;
  }

  .flights-table th,
  .flights-table td {
    padding: 0.75rem;
  }

  .route-cell strong {
    font-size: 0.9rem;
  }

  .btn-book {
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
  }
}
</style>
