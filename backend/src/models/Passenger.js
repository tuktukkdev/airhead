const { DataTypes } = require('sequelize');

// модель пассажира
module.exports = (sequelize) =>
  sequelize.define('Passenger', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    first_name: { type: DataTypes.STRING(100), allowNull: false },
    last_name: { type: DataTypes.STRING(100), allowNull: false },
    passport_number: { type: DataTypes.STRING(50), allowNull: false }
  }, {
    tableName: 'passengers',
    timestamps: false
  });
