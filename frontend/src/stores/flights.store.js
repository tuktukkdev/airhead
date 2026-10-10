import { defineStore } from 'pinia'
import api from '../api/axios'

// стор для работы с рейсами
export const useFlightsStore = defineStore('flights', {
  state: () => ({
    flights: [],
    selected: null
  }),
  actions: {
    // поиск рейсов
    async search(params) {
      const res = await api.get('/flights/search', { params })
      this.flights = res.data
    },
    // получить расписание (детали рейса)
    async getSchedule(id) {
      const res = await api.get(`/schedules/${id}`)
      this.selected = res.data
    },
    // создать расписание
    async create(data) {
      const res = await api.post('/schedules', data)
      return res.data
    },
    // создать самолёт (ADMIN)
    async createAircraft(data) {
      const res = await api.post('/aircrafts', data)
      return res.data
    }
  }
})
