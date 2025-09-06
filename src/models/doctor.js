const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Doctor extends Model {}

Doctor.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  specialization: { type: DataTypes.STRING, allowNull: true },
  email: { type: DataTypes.STRING, allowNull: true, validate: { isEmail: true } },
  phone: { type: DataTypes.STRING, allowNull: true }
}, {
  sequelize,
  modelName: 'Doctor',
  tableName: 'doctors',
  timestamps: true
});

module.exports = Doctor;
