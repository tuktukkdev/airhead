require('dotenv').config()
const express = require('express')
const cors = require('cors')
const flightRoutes = require('./routes/flights.routes')
const scheduleRoutes = require('./routes/schedules.routes')
const bookingRoutes = require('./routes/bookings.routes')
const authRoutes = require('./routes/auth.routes')
const aircraftRoutes = require('./routes/aircrafts.routes')
const airportRoutes = require('./routes/airports.routes') 
const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/bookings', bookingRoutes)
app.use('/api/schedules', scheduleRoutes)
app.use('/api/flights', flightRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/aircrafts', aircraftRoutes)
app.use('/api/airports', airportRoutes)
app.get('/health', (req, res) => {
  res.json({ status: 'OK' })
})

module.exports = app
