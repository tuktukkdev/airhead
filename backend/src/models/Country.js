const { DataTypes } = require('sequelize');

// модель страны
module.exports = (sequelize) =>
  sequelize.define('Country', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false }
  }, {
    tableName: 'countries',
    timestamps: false
  });
