const { Op } = require('sequelize')
const {
  Schedule,
  Route,
  Airport,
  City,
  Aircraft
} = require('../models')

// контроллер полётов

// поиск доступных полётов
exports.search = async (req, res) => {
  try {
    const { from, to, date } = req.query

    if (!from || !to || !date) {
      return res.status(400).json({
        message: 'from, to and date are required'
      })
    }

    const startDate = new Date(date)
    const endDate = new Date(date)
    endDate.setHours(23, 59, 59)

    const flights = await Schedule.findAll({
      where: {
        departure_time: {
          [Op.between]: [startDate, endDate]
        }
      },
      include: [
        {
          model: Route,
          include: [
            {
              model: Airport,
              as: 'FromAirport',
              where: { code: from },
              include: [{ model: City }]
            },
            {
              model: Airport,
              as: 'ToAirport',
              where: { code: to },
              include: [{ model: City }]
            }
          ]
        },
        {
          model: Aircraft
        }
      ]
    })

    res.json(flights)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Search error' })
  }
}
