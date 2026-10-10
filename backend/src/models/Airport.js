const { DataTypes } = require('sequelize');

// модель аэропорта
module.exports = (sequelize) =>
  sequelize.define('Airport', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(150), allowNull: false },
    code: { type: DataTypes.STRING(10), allowNull: false, unique: true },
    city_id: { type: DataTypes.INTEGER, allowNull: false }
  }, {
    tableName: 'airports',
    timestamps: false
  });
