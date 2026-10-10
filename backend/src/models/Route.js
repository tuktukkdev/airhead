const { DataTypes } = require('sequelize');

// модель маршрута (из аэропорта в аэропорт)
module.exports = (sequelize) =>
  sequelize.define('Route', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    from_airport_id: { type: DataTypes.INTEGER, allowNull: false },
    to_airport_id: { type: DataTypes.INTEGER, allowNull: false }
  }, {
    tableName: 'routes',
    timestamps: false
  });
