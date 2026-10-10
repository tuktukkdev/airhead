const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { User, Profile } = require('../models')

// контроллер аутентификации
// регистрация
exports.register = async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' })
    }

    const exists = await User.findOne({ where: { email } })
    if (exists) {
      return res.status(409).json({ message: 'User already exists' })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await User.create({
      email,
      password: hash,
      role: 'USER'
    })

    await Profile.create({
      user_id: user.id,
      first_name: firstName || null,
      last_name: lastName || null
    })

    res.status(201).json({ message: 'User registered successfully' })
  } catch (err) {
    res.status(500).json({ message: 'Registration error' })
  }
}


// вход (логин)
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ where: { email } })
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) {
      return res.status(401).json({ message: 'Invalid password' })
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    )

    res.json({ token, user: { id: user.id, email: user.email, role: user.role } })
  } catch (err) {
    res.status(500).json({ message: 'Login error' })
  }
}


// получение профиля пользователя
exports.profile = async (req, res) => {
  try {
    const userId = req.user.id
    const user = await User.findOne({ where: { id: userId } })
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json({ id: user.id, email: user.email, role: user.role })
  } catch (err) {
    res.status(500).json({ message: 'Profile fetch error' })
  }
}
