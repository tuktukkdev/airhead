<template>
  <div class="admin-container">
    <div class="admin-wrapper">
      <h2>Admin: Manage Flights</h2>

      <div class="form-section">
        <h3>Create New Flight Schedule</h3>
        <form @submit.prevent="createFlight" class="admin-form">
          <Toast :message="success" type="success" @close="success = ''" />
          <Toast :message="error" type="error" @close="error = ''" />
        <div class="form-row">
          <div class="form-group autocomplete-wrapper">
            <label for="fromCode">From Airport Code</label>
            <input 
              id="fromCode"
              v-model="fromCode" 
              placeholder="e.g., JFK"
              type="text"
              required
              @focus="showFromCodeSuggestions = true"
              @blur="closeSuggestions(() => showFromCodeSuggestions = false)"
            />
            <div v-if="showFromCodeSuggestions && filteredFromAirports.length > 0" class="suggestions">
              <div 
                v-for="airport in filteredFromAirports" 
                :key="airport.id"
                class="suggestion-item"
                @click="selectFromAirport(airport)"
              >
                <span class="airport-code">{{ airport.code }}</span>
                <span class="airport-details">{{ airport.city }}, {{ airport.country }}</span>
              </div>
            </div>
            <small>Enter departure airport code</small>
          </div>

          <div class="form-group autocomplete-wrapper">
            <label for="fromCity">From City</label>
            <input 
              id="fromCity"
              v-model="fromCity" 
              placeholder="e.g., New York"
              type="text"
              required
              @focus="showFromCitySuggestions = true"
              @blur="closeSuggestions(() => showFromCitySuggestions = false)"
            />
            <div v-if="showFromCitySuggestions && filteredFromCities.length > 0" class="suggestions">
              <div 
                v-for="city in filteredFromCities" 
                :key="city.id"
                class="suggestion-item"
                @click="selectFromCity(city)"
              >
                <span class="airport-code">{{ city.name }}</span>
                <span class="airport-details">{{ city.country }}</span>
              </div>
            </div>
            <small>Enter departure city</small>
          </div>

          <div class="form-group autocomplete-wrapper">
            <label for="fromCountry">From Country</label>
            <input 
              id="fromCountry"
              v-model="fromCountry" 
              placeholder="e.g., USA"
              type="text"
              required
              @focus="showFromCountrySuggestions = true"
              @blur="closeSuggestions(() => showFromCountrySuggestions = false)"
            />
            <div v-if="showFromCountrySuggestions && filteredFromCountries.length > 0" class="suggestions">
              <div 
                v-for="country in filteredFromCountries" 
                :key="country.id"
                class="suggestion-item"
                @click="selectFromCountry(country)"
              >
                <span class="airport-code">{{ country.name }}</span>
              </div>
            </div>
            <small>Enter departure country</small>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group autocomplete-wrapper">
            <label for="toCode">To Airport Code</label>
            <input 
              id="toCode"
              v-model="toCode" 
              placeholder="e.g., LHR"
              type="text"
              required
              @focus="showToCodeSuggestions = true"
              @blur="closeSuggestions(() => showToCodeSuggestions = false)"
            />
            <div v-if="showToCodeSuggestions && filteredToAirports.length > 0" class="suggestions">
              <div 
                v-for="airport in filteredToAirports" 
                :key="airport.id"
                class="suggestion-item"
                @click="selectToAirport(airport)"
              >
                <span class="airport-code">{{ airport.code }}</span>
                <span class="airport-details">{{ airport.city }}, {{ airport.country }}</span>
              </div>
            </div>
            <small>Enter arrival airport code</small>
          </div>

          <div class="form-group autocomplete-wrapper">
            <label for="toCity">To City</label>
            <input 
              id="toCity"
              v-model="toCity" 
              placeholder="e.g., London"
              type="text"
              required
              @focus="showToCitySuggestions = true"
              @blur="closeSuggestions(() => showToCitySuggestions = false)"
            />
            <div v-if="showToCitySuggestions && filteredToCities.length > 0" class="suggestions">
              <div 
                v-for="city in filteredToCities" 
                :key="city.id"
                class="suggestion-item"
                @click="selectToCity(city)"
              >
                <span class="airport-code">{{ city.name }}</span>
                <span class="airport-details">{{ city.country }}</span>
              </div>
            </div>
            <small>Enter arrival city</small>
          </div>

          <div class="form-group autocomplete-wrapper">
            <label for="toCountry">To Country</label>
            <input 
              id="toCountry"
              v-model="toCountry" 
              placeholder="e.g., UK"
              type="text"
              required
              @focus="showToCountrySuggestions = true"
              @blur="closeSuggestions(() => showToCountrySuggestions = false)"
            />
            <div v-if="showToCountrySuggestions && filteredToCountries.length > 0" class="suggestions">
              <div 
                v-for="country in filteredToCountries" 
                :key="country.id"
                class="suggestion-item"
                @click="selectToCountry(country)"
              >
                <span class="airport-code">{{ country.name }}</span>
              </div>
            </div>
            <small>Enter arrival country</small>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="aircraftId">Aircraft</label>
            <select 
              id="aircraftId"
              v-model.number="aircraftId" 
              required
            >
              <option value="" disabled>Select an aircraft</option>
              <option v-for="aircraft in aircrafts" :key="aircraft.id" :value="aircraft.id">
                {{ aircraft.model }} ({{ aircraft.seats }} seats)
              </option>
            </select>
            <small>Select the aircraft for this flight</small>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="departure">Departure Time</label>
            <input 
              id="departure"
              v-model="departure" 
              type="time"
              required
            />
          </div>

          <div class="form-group">
            <label for="arrival">Arrival Time</label>
            <input 
              id="arrival"
              v-model="arrival" 
              type="time"
              required
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="startDate">Start Date</label>
            <input 
              id="startDate"
              v-model="startDate" 
              type="date"
              required
            />
          </div>

          <div class="form-group">
            <label for="endDate">End Date</label>
            <input 
              id="endDate"
              v-model="endDate" 
              type="date"
              required
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="price">Price ($)</label>
            <input 
              id="price"
              v-model="price" 
              type="number"
              placeholder="0.00"
              step="0.01"
              required
            />
          </div>

          <div class="form-group checkbox-group">
            <label for="repeat">
              <input 
                id="repeat"
                type="checkbox" 
                v-model="repeat"
              />
              Repeat Schedule
            </label>
            <small>Check if this flight repeats regularly</small>
          </div>
        </div>

        <button class="btn-book" type="submit">Create Flight Schedule</button>
      </form>
    </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useFlightsStore } from '../stores/flights.store'
import api from '../api/axios'
import Toast from '../components/Toast.vue'

// админ-панель — управление рейсами

const fromCode = ref('')
const fromCity = ref('')
const fromCountry = ref('')

const toCode = ref('')
const toCity = ref('')
const toCountry = ref('')

const showFromCodeSuggestions = ref(false)
const showFromCitySuggestions = ref(false)
const showFromCountrySuggestions = ref(false)
const showToCodeSuggestions = ref(false)
const showToCitySuggestions = ref(false)
const showToCountrySuggestions = ref(false)

const airports = ref([])
const cities = ref([])
const countries = ref([])
const aircrafts = ref([])
const success = ref('')
const aircraftId = ref('')
const departure = ref('')
const arrival = ref('')
const startDate = ref('')
const endDate = ref('')
const repeat = ref(false)
const price = ref(0)
const store = useFlightsStore()
const loading = ref(false)
const error = ref('')

// загрузка справочных данных (аэропорты, города, страны, самолёты)
onMounted(async () => {
  try {
    const [airportsRes, citiesRes, countriesRes, aircraftsRes] = await Promise.all([
      api.get('/airports/all'),
      api.get('/airports/cities'),
      api.get('/airports/countries'),
      api.get('/aircrafts')
    ])
    airports.value = airportsRes.data
    cities.value = citiesRes.data
    countries.value = countriesRes.data
    aircrafts.value = aircraftsRes.data
  } catch (err) {
    console.error('Error loading data:', err)
  }
})

// закрыть подсказки с небольшой задержкой
const closeSuggestions = (callback) => {
  setTimeout(() => {
    callback()
  }, 200)
}

// подсказки для поля кода отправления
const filteredFromAirports = computed(() => {
  if (!fromCode.value) return []
  return airports.value.filter(a => 
    a.code.toUpperCase().includes(fromCode.value.toUpperCase()) ||
    a.city.toUpperCase().includes(fromCode.value.toUpperCase())
  ).slice(0, 5)
})

// подсказки для поля города отправления
const filteredFromCities = computed(() => {
  if (!fromCity.value) return []
  return cities.value.filter(c => 
    c.name.toUpperCase().includes(fromCity.value.toUpperCase())
  ).slice(0, 5)
})

// подсказки для поля страны отправления
const filteredFromCountries = computed(() => {
  if (!fromCountry.value) return []
  return countries.value.filter(c => 
    c.name.toUpperCase().includes(fromCountry.value.toUpperCase())
  ).slice(0, 5)
})

// подсказки для поля кода прилёта
const filteredToAirports = computed(() => {
  if (!toCode.value) return []
  return airports.value.filter(a => 
    a.code.toUpperCase().includes(toCode.value.toUpperCase()) ||
    a.city.toUpperCase().includes(toCode.value.toUpperCase())
  ).slice(0, 5)
})

// подсказки для поля города прилёта
const filteredToCities = computed(() => {
  if (!toCity.value) return []
  return cities.value.filter(c => 
    c.name.toUpperCase().includes(toCity.value.toUpperCase())
  ).slice(0, 5)
})

// подсказки для поля страны прилёта
const filteredToCountries = computed(() => {
  if (!toCountry.value) return []
  return countries.value.filter(c => 
    c.name.toUpperCase().includes(toCountry.value.toUpperCase())
  ).slice(0, 5)
})

// обработчики выбора из подсказок
const selectFromAirport = (airport) => {
  fromCode.value = airport.code
  fromCity.value = airport.city
  fromCountry.value = airport.country
  showFromCodeSuggestions.value = false
}

const selectFromCity = (city) => {
  fromCity.value = city.name
  fromCountry.value = city.country
  showFromCitySuggestions.value = false
}

const selectFromCountry = (country) => {
  fromCountry.value = country.name
  showFromCountrySuggestions.value = false
}

const selectToAirport = (airport) => {
  toCode.value = airport.code
  toCity.value = airport.city
  toCountry.value = airport.country
  showToCodeSuggestions.value = false
}

const selectToCity = (city) => {
  toCity.value = city.name
  toCountry.value = city.country
  showToCitySuggestions.value = false
}

const selectToCountry = (country) => {
  toCountry.value = country.name
  showToCountrySuggestions.value = false
}

// создание расписания рейса (только админ)
const createFlight = async () => {
  try {
    loading.value = true
    error.value = ''
    success.value = ''

    if (!fromCode.value || !fromCity.value || !fromCountry.value) {
      error.value = 'Please fill in all departure details'
      return
    }
    if (!toCode.value || !toCity.value || !toCountry.value) {
      error.value = 'Please fill in all arrival details'
      return
    }
    if (!aircraftId.value || !departure.value || !arrival.value || !startDate.value || !endDate.value) {
      error.value = 'Please fill in all flight details'
      return
    }

    const fromResponse = await api.post('/flights/airport/get-or-create', {
      code: fromCode.value.toUpperCase(),
      city: fromCity.value,
      country: fromCountry.value
    })
    const fromAirportId = fromResponse.data.id

    const toResponse = await api.post('/flights/airport/get-or-create', {
      code: toCode.value.toUpperCase(),
      city: toCity.value,
      country: toCountry.value
    })
    const toAirportId = toResponse.data.id

    const routeResponse = await api.post('/flights/route/get-or-create', {
      fromAirportId,
      toAirportId
    })
    const routeId = routeResponse.data.id

    const flightRes = await api.post('/schedules', {
      route_id: routeId,
      aircraft_id: aircraftId.value,
      departure_time: departure.value,
      arrival_time: arrival.value,
      start_date: startDate.value,
      end_date: endDate.value,
      repeat: repeat.value,
      price: price.value
    })

    console.log('Flight created successfully:', flightRes.data)

    success.value = 'Flight schedule created successfully!'
    setTimeout(() => { success.value = '' }, 4000)

    fromCode.value = ''
    fromCity.value = ''
    fromCountry.value = ''
    toCode.value = ''
    toCity.value = ''
    toCountry.value = ''
    aircraftId.value = ''
    departure.value = ''
    arrival.value = ''
    startDate.value = ''
    endDate.value = ''
    repeat.value = false
    price.value = 0

  } catch (err) {
    error.value = err.response?.data?.message || err.message || 'Error creating flight'
    console.error('Error creating flight:', err)
    setTimeout(() => { error.value = '' }, 6000)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.admin-container {
  background: #f3f4f6;
  padding: 2rem 0;
}

.admin-wrapper {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem;
}

h2 {
  margin-bottom: 2rem;
  color: #1f2937;
  font-size: 1.875rem;
}

h3 {
  font-size: 1.25rem;
  color: #374151;
  margin-bottom: 1.5rem;
}

.form-section {
  background: white;
  padding: 2rem;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.admin-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

 

.checkbox-group {
  justify-content: flex-end;
}

.checkbox-group label {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 500;
  cursor: pointer;
}

.checkbox-group input[type="checkbox"] {
  width: auto;
}

.autocomplete-wrapper {
  position: relative;
  width: 100%;
}

 

.suggestion-item .airport-code {
  font-weight: 600;
  color: #667eea;
  min-width: 50px;
}

.suggestion-item .airport-details {
  flex: 1;
  margin-left: 1rem;
  color: #6b7280;
  font-size: 0.85rem;
}

 


small {
  font-size: 0.8rem;
  color: #6b7280;
}

 

.success-popup {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  background: #d1fae5;
  color: #065f46;
  border: 1px solid #10b981;
  border-radius: 6px;
  font-weight: 600;
}

.error-popup {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  background: #fee2e2;
  color: #991b1b;
  border: 1px solid #ef4444;
  border-radius: 6px;
  font-weight: 600;
}

@media (max-width: 768px) {
  .admin-container {
    padding: 1rem 0;
  }

  .admin-wrapper {
    padding: 0 1rem;
  }

  .form-section {
    padding: 1.5rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

}
</style>
