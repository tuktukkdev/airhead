const {
  Booking,
  Passenger,
  Ticket,
  Schedule,
  Aircraft,
  Route,
  Airport
} = require('../models');

// контроллер бронирований

// получение моих бронирований
exports.myBookings = async (req, res) => {
  try {

    if (!req.user || !req.user.id) {
      return res.status(400).json({ message: 'User ID is missing' });
    }

    const bookings = await Booking.findAll({
      where: { user_id: req.user.id },
      include: [
        {
          model: Schedule,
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
        },
        {
          model: Ticket,
          include: [Passenger]
        }
      ]
    });

    const result = bookings.map(b => ({
      id: b.id,
      status: b.status,
      created_at: b.created_at,
      schedule: b.Schedule ? {
        id: b.Schedule.id,
        departure_time: b.Schedule.departure_time,
        arrival_time: b.Schedule.arrival_time,
        price: b.Schedule.price,
        route: b.Schedule.Route ? {
          id: b.Schedule.Route.id,
          from: b.Schedule.Route.FromAirport ? {
            id: b.Schedule.Route.FromAirport.id,
            name: b.Schedule.Route.FromAirport.name,
            code: b.Schedule.Route.FromAirport.code
          } : null,
          to: b.Schedule.Route.ToAirport ? {
            id: b.Schedule.Route.ToAirport.id,
            name: b.Schedule.Route.ToAirport.name,
            code: b.Schedule.Route.ToAirport.code
          } : null
        } : null,
        aircraft: b.Schedule.Aircraft ? {
          id: b.Schedule.Aircraft.id,
          model: b.Schedule.Aircraft.model,
          seats: b.Schedule.Aircraft.seats
        } : null
      } : null,
      tickets: (b.Tickets || []).map(t => ({
        id: t.id,
        passenger: t.Passenger ? {
          id: t.Passenger.id,
          first_name: t.Passenger.first_name,
          last_name: t.Passenger.last_name,
          passport_number: t.Passenger.passport_number
        } : null,
        seat_number: t.seat_number 
      }))
    }));

    res.json(result);
  } catch (error) {
    console.error('Error in myBookings:', error); 


    if (error.name === 'SequelizeDatabaseError') {
      return res.status(500).json({ message: 'Database error', error: error.message });
    }

    res.status(500).json({ message: 'Fetch error', error: error.message });
  }
}

// отмена бронирования
exports.cancel = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      where: {
        id: req.params.id,
        user_id: req.user.id
      }
    })

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' })
    }

    booking.status = 'CANCELLED'
    await booking.save()

    res.json({ message: 'Booking cancelled' })
  } catch (error) {
    console.error('Error in cancel booking:', error)
    res.status(500).json({ message: 'Cancel error', error: error.message })
  }
}

// создание бронирования
exports.create = async (req, res) => {
  try {
    const userId = req.user.id;
    const { schedule_id, passengers } = req.body;

    if (!schedule_id || !passengers || !passengers.length) {
      return res.status(400).json({ message: 'Invalid data' });
    }

    const schedule = await Schedule.findByPk(schedule_id, {
      include: [Aircraft]
    });
    if (!schedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }

    const aircraftSeats = schedule.Aircraft.seats;

    const existingTickets = await Ticket.findAll({
      include: [{
        model: Booking,
        where: { schedule_id }   
      }]
    });

    // список занятых мест
    const takenSeats = existingTickets
      .map(t => t.seat_number)
      .filter(s => s !== null);

    const booking = await Booking.create({
      user_id: userId,
      schedule_id,
      status: 'CONFIRMED'
    });

    for (const p of passengers) {
      const passenger = await Passenger.create({
        first_name: p.first_name,
        last_name: p.last_name,
        passport_number: p.passport_number
      });

      let seatNumber = p.seat_number || null;

      if (seatNumber) {
        if (seatNumber < 1 || seatNumber > aircraftSeats) {
          return res.status(400).json({ message: `Seat ${seatNumber} is invalid` });
        }
        if (takenSeats.includes(seatNumber)) {
          return res.status(400).json({ message: `Seat ${seatNumber} is already taken` });
        }
        takenSeats.push(seatNumber);
      } else {
        const availableSeats = [];
        for (let i = 1; i <= aircraftSeats; i++) {
          if (!takenSeats.includes(i)) {
            availableSeats.push(i);
          }
        }

        if (availableSeats.length === 0) {
          return res.status(400).json({ message: 'No seats available' });
        }

        seatNumber =
          availableSeats[Math.floor(Math.random() * availableSeats.length)];
        takenSeats.push(seatNumber);
      }

      await Ticket.create({
        booking_id: booking.id,
        passenger_id: passenger.id,
        schedule_id, 
        seat_number: seatNumber
      });
    }

    res.status(201).json({
      message: 'Booking created',
      booking_id: booking.id
    });
  } catch (error) {
    console.error('Booking create error:', error);
    res.status(500).json({ message: 'Booking error' });
  }
};
