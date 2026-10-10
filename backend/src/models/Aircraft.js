const { DataTypes } = require('sequelize');

// модель самолёта
module.exports = (sequelize) =>
  sequelize.define('Aircraft', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    model: { type: DataTypes.STRING(100), allowNull: false },
    seats: { type: DataTypes.INTEGER, allowNull: false }
  }, {
    tableName: 'aircrafts',
    timestamps: false
  });
