const { Aircraft } = require('../models');

// контроллер самолётов
// получение всех самолётов
exports.getAll = async (req, res) => {
  try {
    const aircrafts = await Aircraft.findAll({
      attributes: ['id', 'model', 'seats'],
      order: [['id', 'ASC']]
    });

    res.json(aircrafts);
  } catch (error) {
    console.error('Aircraft fetch error:', error);
    res.status(500).json({ message: 'Error fetching aircrafts' });
  }
};

// Получение самолёта по id
exports.getById = async (req, res) => {
  try {
    const aircraft = await Aircraft.findByPk(req.params.id);

    if (!aircraft) {
      return res.status(404).json({ message: 'Aircraft not found' });
    }

    res.json({
      id: aircraft.id,
      model: aircraft.model,
      seats: aircraft.seats
    });
  } catch (error) {
    res.status(500).json({ message: 'Aircraft fetch error' });
  }
};

// Добавление нового самолёта (только ADMIN)
exports.create = async (req, res) => {
  try {
    // проверка роли
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden: Admins only' });
    }

    const { model, seats } = req.body;

    if (!model || !seats || seats <= 0) {
      return res.status(400).json({ message: 'Invalid data' });
    }

    const aircraft = await Aircraft.create({ model, seats });

    res.status(201).json({
      message: 'Aircraft created',
      id: aircraft.id,
      model: aircraft.model,
      seats: aircraft.seats
    });
  } catch (error) {
    console.error('Aircraft create error:', error);
    res.status(500).json({ message: 'Aircraft creation error' });
  }
};
