const router = require('express').Router();
const airportsController = require('../controllers/airports.controller');

// роуты для работы с аэропортами
// получить все аэропорты
router.get('/all', airportsController.getAllAirports);

// поиск аэропортов по запросу (код, город, страна)
router.get('/search', airportsController.searchAirports);

// получить список стран
router.get('/countries', airportsController.getCountries);

// получить список городов
router.get('/cities', airportsController.getCities);

module.exports = router;
