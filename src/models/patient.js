const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Patient extends Model {}

Patient.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  age: { type: DataTypes.INTEGER, allowNull: true },
  gender: { type: DataTypes.STRING, allowNull: true },
  medicalHistory: { type: DataTypes.TEXT, allowNull: true }
}, {
  sequelize,
  modelName: 'Patient',
  tableName: 'patients',
  timestamps: true
});

module.exports = Patient;
