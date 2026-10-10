<template>
  <div class="bookings-container">
    <h2>My Bookings</h2>

    <div v-if="bookings.length === 0" class="no-bookings">
      <p>You haven't made any bookings yet.</p>
      <router-link to="/search" class="link-search">Search for flights</router-link>
    </div>

    <div v-else class="bookings-list">
      <div v-for="b in bookings" :key="b.id" class="booking-card">
        <div class="booking-details">
          <h3>Booking #{{ b.id }}</h3>

          <div class="detail-row">
            <span class="label">Route:</span>
            <span class="value">
              {{ b.schedule && b.schedule.route && b.schedule.route.from ? b.schedule.route.from.code : 'N/A' }}
              →
              {{ b.schedule && b.schedule.route && b.schedule.route.to ? b.schedule.route.to.code : 'N/A' }}
            </span>
          </div>

          <div class="detail-row">
            <span class="label">Departure:</span>
            <span class="value">{{ formatDate(b.schedule?.departure_time) }}</span>
          </div>

          <div class="detail-row">
            <span class="label">Arrival:</span>
            <span class="value">{{ formatDate(b.schedule?.arrival_time) }}</span>
          </div>

          <div class="detail-row">
            <span class="label">Aircraft:</span>
            <span class="value">{{ b.schedule?.aircraft?.model || '—' }}</span>
          </div>

          <div class="detail-row">
            <span class="label">Tickets:</span>
            <span class="value">
              <ul class="tickets-list">
                <li v-for="t in b.tickets" :key="t.id">
                  {{ t.passenger ? `${t.passenger.first_name} ${t.passenger.last_name}` : 'Passenger' }} —
                  <strong class="seat-label">{{ t.seat_number || 'Not assigned' }}</strong>
                </li>
              </ul>
            </span>
          </div>

          <div class="detail-row">
            <span class="label">Status:</span>
            <span class="value status">{{ b.status }}</span>
          </div>
        </div>
        <button class="btn-cancel" @click="cancel(b.id)">Cancel Booking</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useBookingsStore } from '../stores/bookings.store'

// страница "мои бронирования"
const bookings = ref([])
const store = useBookingsStore()

// загрузка моих бронирований из стора
const load = async () => {
  bookings.value = await store.fetchMy()
}

onMounted(load)

// отмена бронирования
const cancel = async (id) => {
  if (confirm('Are you sure you want to cancel this booking?')) {
    await store.cancel(id)
    await load()
  }
}

// простое форматирование даты для отображения
const formatDate = (d) => {
  if (!d) return 'N/A'
  const dt = new Date(d)
  return dt.toLocaleString()
}
</script>

<style scoped>
.bookings-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

h2 {
  margin-bottom: 2rem;
  color: #1f2937;
}

.no-bookings {
  text-align: center;
  padding: 3rem 2rem;
  background: #f3f4f6;
  border-radius: 0.75rem;
}

.no-bookings p {
  font-size: 1.1rem;
  color: #6b7280;
  margin-bottom: 1.5rem;
}

.link-search {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s;
}

.link-search:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

.bookings-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 1.5rem;
}

.booking-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.booking-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.booking-details h3 {
  font-size: 1.1rem;
  color: #1f2937;
  margin: 0 0 1rem 0;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #f3f4f6;
}

.detail-row:last-of-type {
  border-bottom: none;
}

.label {
  font-weight: 600;
  color: #6b7280;
  font-size: 0.9rem;
}

.value {
  color: #1f2937;
  font-weight: 500;
}

.value.seat {
  background: #dbeafe;
  color: #1e40af;
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.9rem;
}

.value.status {
  color: #15803d;
  font-weight: 600;
}

/* cancel button visuals are global (.btn-cancel/.btn-danger in src/style.css) */

@media (max-width: 768px) {
  .bookings-container {
    padding: 1rem;
  }

  .bookings-list {
    grid-template-columns: 1fr;
  }
}
</style>
