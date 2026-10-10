const router = require('express').Router();
const controller = require('../controllers/aircrafts.controller');
const auth = require('../middleware/auth.middleware');

router.get('/', controller.getAll);
router.get('/:id', auth, controller.getById);
router.post('/', auth, controller.create); // только ADMIN внутри контроллера

module.exports = router;