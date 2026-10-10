<template>
  <div class="card">
    <div>
      <strong>
        {{ flight.Route.FromAirport.code }}
        →
        {{ flight.Route.ToAirport.code }}
      </strong>
      <p class="departure">{{ formatDateTime(flight.departure_time) }}</p>
      <p class="route-info">{{ flight.Route.FromAirport.City.name }} → {{ flight.Route.ToAirport.City.name }}</p>
    </div>

    <div class="right">
      <span class="price">{{ flight.price }} $</span>
      <router-link :to="`/booking/${flight.id}`">
        <button>Book</button>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { formatDateTime } from '../utils/dateFormat'

// компонент карточки рейса
// отображает маршрут, время и цену
defineProps({ flight: Object })
</script>

<style scoped>
.card {
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  transition: all 0.2s;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: #667eea;
}

.card > div:first-child {
  flex: 1;
}

strong {
  font-size: 1.25rem;
  color: #1f2937;
  display: block;
  margin-bottom: 0.5rem;
}

.departure {
  color: #667eea;
  font-weight: 600;
  margin: 0.5rem 0;
  font-size: 1rem;
}

.route-info {
  color: #6b7280;
  font-size: 0.9rem;
  margin: 0;
}

.right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.75rem;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #667eea;
}

button {
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

/* 📱 */
@media (max-width: 640px) {
  .card {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .right {
    width: 100%;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  strong {
    font-size: 1.1rem;
  }

  .departure {
    font-size: 0.95rem;
  }

  button {
    padding: 0.65rem 1.25rem;
    font-size: 0.9rem;
  }
}
</style>
