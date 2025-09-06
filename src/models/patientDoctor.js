const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class PatientDoctor extends Model {}

PatientDoctor.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  patientId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'patients', key: 'id' }
  },
  doctorId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: { model: 'doctors', key: 'id' }
  }
}, {
  sequelize,
  modelName: 'PatientDoctor',
  tableName: 'patient_doctors',
  timestamps: true,
  indexes: [
    { unique: true, fields: ['patientId', 'doctorId'] }
  ]
});

module.exports = PatientDoctor;
