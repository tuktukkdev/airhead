const router = require('express').Router()
const controller = require('../controllers/flights.controller')
const routesController = require('../controllers/routes.controller')

// роуты для поиска полётов и создания аэропортов/маршрутов
router.get('/search', controller.search)
router.post('/airport/get-or-create', routesController.getOrCreateAirport)
router.post('/route/get-or-create', routesController.getOrCreateRoute)

module.exports = router
