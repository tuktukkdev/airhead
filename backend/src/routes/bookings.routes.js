const router = require('express').Router()
const controller = require('../controllers/bookings.controller')
const auth = require('../middleware/auth.middleware')

// роуты бронирований
// создать бронирование
router.post('/', auth, controller.create)
// получить мои бронирования
router.get('/my', auth, controller.myBookings)
// отменить бронирование
router.delete('/:id', auth, controller.cancel)

module.exports = router
