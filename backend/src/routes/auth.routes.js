const router = require('express').Router()
const controller = require('../controllers/auth.controller')
const authMiddleware = require('../middleware/auth.middleware')

// роуты для регистрации и логина
router.post('/register', controller.register)
router.post('/login', controller.login)
// получить профиль (требует авторизации)
router.get('/profile', authMiddleware, controller.profile)

module.exports = router
