const { DataTypes } = require('sequelize');

// модель города
module.exports = (sequelize) =>
  sequelize.define('City', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    country_id: { type: DataTypes.INTEGER, allowNull: false }
  }, {
    tableName: 'cities',
    timestamps: false
  });
