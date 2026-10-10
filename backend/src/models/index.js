const sequelize = require('../config/database')

const Country = require('./Country')(sequelize)
const City = require('./City')(sequelize)
const Airport = require('./Airport')(sequelize)
const Aircraft = require('./Aircraft')(sequelize)
const Route = require('./Route')(sequelize)
const Schedule = require('./Schedule')(sequelize)
const User = require('./User')(sequelize)
const Profile = require('./Profile')(sequelize)
const Passenger = require('./Passenger')(sequelize)
const Booking = require('./Booking')(sequelize)
const Ticket = require('./Ticket')(sequelize)

/* География */
Country.hasMany(City, { foreignKey: 'country_id' })
City.belongsTo(Country, { foreignKey: 'country_id' })

City.hasMany(Airport, { foreignKey: 'city_id' })
Airport.belongsTo(City, { foreignKey: 'city_id' })

/* Маршруты */
Airport.hasMany(Route, { foreignKey: 'from_airport_id', as: 'FromRoutes' })
Airport.hasMany(Route, { foreignKey: 'to_airport_id', as: 'ToRoutes' })

Route.belongsTo(Airport, { foreignKey: 'from_airport_id', as: 'FromAirport' })
Route.belongsTo(Airport, { foreignKey: 'to_airport_id', as: 'ToAirport' })

/* Расписание */
Route.hasMany(Schedule, { foreignKey: 'route_id' })
Schedule.belongsTo(Route, { foreignKey: 'route_id' })

Aircraft.hasMany(Schedule, { foreignKey: 'aircraft_id' })
Schedule.belongsTo(Aircraft, { foreignKey: 'aircraft_id' })

/* Пользователи */
User.hasOne(Profile, { foreignKey: 'user_id' })
Profile.belongsTo(User, { foreignKey: 'user_id' })

User.hasMany(Booking, { foreignKey: 'user_id' })
Booking.belongsTo(User, { foreignKey: 'user_id' })

/* Бронирование */
Schedule.hasMany(Booking, { foreignKey: 'schedule_id' })
Booking.belongsTo(Schedule, { foreignKey: 'schedule_id' })

Booking.hasMany(Ticket, { foreignKey: 'booking_id' })
Ticket.belongsTo(Booking, { foreignKey: 'booking_id' })

Passenger.hasMany(Ticket, { foreignKey: 'passenger_id' })
Ticket.belongsTo(Passenger, { foreignKey: 'passenger_id' })

module.exports = {
  sequelize,
  Country,
  City,
  Airport,
  Aircraft,
  Route,
  Schedule,
  User,
  Profile,
  Passenger,
  Booking,
  Ticket
}
