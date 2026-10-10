import { defineStore } from 'pinia'
import api from '../api/axios'

// стор бронирований
export const useBookingsStore = defineStore('bookings', {
  state: () => ({
    my: []
  }),

  actions: {
    /* Мои бронирования */
    // получить мои бронирования
    async fetchMy() {
      const res = await api.get('/bookings/my')
      this.my = res.data
      return this.my
    },

    /* Отмена */
    // отменить бронирование
    async cancel(id) {
      await api.delete(`/bookings/${id}`)
      await this.fetchMy()
    },

    /* СОЗДАНИЕ БРОНИРОВАНИЯ */
    // создать бронирование
    async create(scheduleId, passenger) {
      const payload = {
        schedule_id: scheduleId,
        passengers: [
          {
            first_name: passenger.first_name,
            last_name: passenger.last_name,
            passport_number: passenger.passport_number,
            seat_number: passenger.seat_number ?? null
          }
        ]
      }

      const res = await api.post('/bookings', payload)
      return res.data
    }
  }
})
