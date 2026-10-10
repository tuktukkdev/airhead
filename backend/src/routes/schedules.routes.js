const router = require('express').Router();
const controller = require('../controllers/schedules.controller');
const auth = require('../middleware/auth.middleware');

// роуты расписания (создание/просмотр/занятые места)
// создание расписания (только ADMIN)
router.post('/', auth, controller.create);
// информация о конкретном рейсе
router.get('/:id', auth, controller.getById);
// получение занятых мест для рейса
router.get('/:id/seats', auth, controller.getTakenSeats);

module.exports = router;
