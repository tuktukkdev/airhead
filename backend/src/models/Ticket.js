const { DataTypes } = require('sequelize');

// модель билета
module.exports = (sequelize) =>
  sequelize.define('Ticket', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    booking_id: { type: DataTypes.INTEGER, allowNull: false },
    passenger_id: { type: DataTypes.INTEGER, allowNull: false },
    seat_number: { type: DataTypes.STRING(10) }
  }, {
    tableName: 'tickets',
    timestamps: false
  });
