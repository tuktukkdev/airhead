<template>
  <div class="container">
    <h2>Бронирование</h2>

    <div v-if="loading">Загрузка данных рейса...</div>
    <div v-else-if="loadError" class="error">{{ loadError }}</div>
      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="success" class="success">{{ success }}</p>
    <div v-else>
      <div class="flight-info">
        <p><strong>Рейс:</strong> {{ scheduleId }}</p>
        <p><strong>Мест в самолёте:</strong> {{ capacity }}</p>
        <p>
          <strong>Занятые места:</strong>
          {{ taken.length ? taken.join(', ') : 'нет' }}
        </p>
      </div>

      <div class="booking-layout">
        
        <form class="booking-form" @submit.prevent="book">
          <h3>Данные пассажира</h3>

          <input v-model="firstName" placeholder="Имя" required />
          <input v-model="lastName" placeholder="Фамилия" required />
          <input v-model="passport" placeholder="Паспорт" required />

          <button class="btn-book" :disabled="submitting">
            {{ submitting ? 'Оформляем...' : 'Забронировать' }}
          </button>
        </form>

        
        <div class="seat-section">
          <h3>Выбор места (необязательно)</h3>

          <SeatMap
            :capacity="capacity"
            :taken="taken"
            :selected="seat"
            @select="toggleSeat"
          />

          <div class="legend">
            <span><span class="box free"></span> Свободно</span>
            <span><span class="box taken"></span> Занято</span>
            <span><span class="box selected"></span> Выбрано</span>
          </div>

          <button
            class="btn-clear"
            @click="seat = null"
            :disabled="seat === null"
          >
            Снять выбор места
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import SeatMap from '../components/SeatMap.vue'
import api from '../api/axios'
import { useBookingsStore } from '../stores/bookings.store'

const route = useRoute()
const scheduleId = route.params.id

const firstName = ref('')
const lastName = ref('')
const passport = ref('')
const seat = ref(null)

const capacity = ref(0)
const taken = ref([])

const loading = ref(true)
const loadError = ref('')
const submitting = ref(false)
const error = ref('')
const success = ref('')

const store = useBookingsStore()

// загрузка данных рейса и занятых мест
onMounted(async () => {
  try {
    const s = await api.get(`/schedules/${scheduleId}`)
    capacity.value = Number(s.data?.aircraft?.seats) || 180

    const t = await api.get(`/schedules/${scheduleId}/seats`)
    taken.value = (t.data?.taken_seats || []).map(x => Number(x)).filter(n => !isNaN(n))
  } catch {
    loadError.value = 'Не удалось загрузить данные рейса'
  } finally {
    loading.value = false
  }
})

// переключить выбор места
const toggleSeat = (n) => {
  seat.value = seat.value === n ? null : n
}

// оформление/создание бронирования
const book = async () => {
  try {
    submitting.value = true
    error.value = ''
    success.value = ''

    await store.create(scheduleId, {
      first_name: firstName.value,
      last_name: lastName.value,
      passport_number: passport.value,
      seat_number: seat.value ?? null
    })

    success.value = 'Бронирование выполнено!'
    firstName.value = ''
    lastName.value = ''
    passport.value = ''
    seat.value = null
  } catch (e) {
    error.value =
      e.response?.data?.message || 'Ошибка бронирования'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem;
}

.flight-info {
  background: #fff;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  margin-bottom: 1rem;
}


.booking-layout {
  display: grid;
  gap: 1.5rem;
}

@media (min-width: 641px) {
  .booking-layout {
    grid-template-columns: 1fr 1.4fr;
  }
}

.booking-form {
  display: grid;
  gap: 0.75rem;
  background: #fff;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  align-self: start;
}

.seat-section {
  background: #fff;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
}

.legend {
  display: flex;
  gap: 1rem;
  margin: 0.75rem 0;
  font-size: 0.9rem;
}

.legend .box {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  display: inline-block;
  border: 1px solid #cbd5e1;
}

.box.free {
  background: #fff;
}

.box.taken {
  background: #cbd5e1;
}

.box.selected {
  background: var(--primary);
}

.error {
  color: var(--danger);
  margin-top: 1rem;
  font-weight: 600;
}

.success {
  color: #16a34a;
  margin-top: 1rem;
  font-weight: 600;
}

</style>
