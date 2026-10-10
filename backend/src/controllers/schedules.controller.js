const { Schedule, Route, Airport, Aircraft, Booking, Ticket, Passenger } = require('../models');
const { Op } = require('sequelize');

// контроллер расписаний
// получение информации о рейсе
exports.getById = async (req, res) => {
  try {
    const schedule = await Schedule.findByPk(req.params.id, {
      include: [
        {
          model: Route,
          include: [
            { model: Airport, as: 'FromAirport' },
            { model: Airport, as: 'ToAirport' }
          ]
        },
        { model: Aircraft }
      ]
    });

    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    res.json({
      id: schedule.id,
      route: {
        from: schedule.Route.FromAirport.name,
        to: schedule.Route.ToAirport.name
      },
      aircraft: {
        model: schedule.Aircraft.model,
        seats: schedule.Aircraft.seats
      },
      departure_time: schedule.departure_time,
      arrival_time: schedule.arrival_time,
      price: schedule.price
    });
  } catch (error) {
    console.error('Get schedule error:', error);
    res.status(500).json({ message: 'Schedule fetch error' });
  }
};

// Получение занятых мест для рейса
exports.getTakenSeats = async (req, res) => {
  try {
    const scheduleId = req.params.id;

    // ищем билеты через Booking → Schedule, игнорируем отменённые бронирования
    const tickets = await Ticket.findAll({
      include: [{
        model: Booking,
        where: {
          schedule_id: scheduleId,
          status: { [Op.ne]: 'CANCELLED' }
        }
      }]
    });

    const takenSeats = tickets
      .map(t => t.seat_number)
      .filter(s => s !== null);

    res.json({
      schedule_id: scheduleId,
      taken_seats: takenSeats
    });
  } catch (error) {
    console.error('Get taken seats error:', error);
    res.status(500).json({ message: 'Taken seats fetch error' });
  }
};
// создание расписаний (одиночных или повторяющихся)
exports.create = async (req, res) => {
  try {
    const {
      route_id,
      aircraft_id,
      departure_time,
      arrival_time,
      start_date,
      end_date,
      repeat,
      price
    } = req.body

    if (!route_id || !aircraft_id || !departure_time || !arrival_time || !start_date) {
      return res.status(400).json({ message: 'Missing required fields' })
    }

    const schedules = []

    let currentDate = new Date(start_date)
    const lastDate = repeat && end_date
      ? new Date(end_date)
      : new Date(start_date)

    while (currentDate <= lastDate) {
      const dateStr = currentDate.toISOString().split('T')[0]

      const dep = new Date(`${dateStr}T${departure_time}`)
      const arr = new Date(`${dateStr}T${arrival_time}`)

      schedules.push({
        route_id,
        aircraft_id,
        departure_time: dep,
        arrival_time: arr,
        price: price || 0
      })

      if (!repeat) break
      currentDate.setDate(currentDate.getDate() + 1)
    }

    await Schedule.bulkCreate(schedules)

    res.status(201).json({
      message: 'Schedules created',
      count: schedules.length
    })
  } catch (error) {
    console.error('Create schedule error:', error)
    res.status(500).json({ message: 'Schedule creation error' })
  }
}
