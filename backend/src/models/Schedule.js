const { DataTypes } = require('sequelize');

// модель расписания (рейс)
module.exports = (sequelize) =>
  sequelize.define('Schedule', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    route_id: { type: DataTypes.INTEGER, allowNull: false },
    aircraft_id: { type: DataTypes.INTEGER, allowNull: false },
    departure_time: { type: DataTypes.DATE, allowNull: false },
    arrival_time: { type: DataTypes.DATE, allowNull: false },
    price: { type: DataTypes.DECIMAL(10,2), allowNull: false }
  }, {
    tableName: 'schedules',
    timestamps: false
  });
