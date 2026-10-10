const { DataTypes } = require('sequelize');

// модель профиля пользователя
module.exports = (sequelize) =>
  sequelize.define('Profile', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false, unique: true },
    first_name: { type: DataTypes.STRING(100) },
    last_name: { type: DataTypes.STRING(100) }
  }, {
    tableName: 'profile',
    timestamps: false
  });
