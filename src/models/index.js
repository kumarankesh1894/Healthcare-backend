const sequelize = require('../config/db');
const User = require('./user');
const Patient = require('./patient');
const Doctor = require('./doctor');
const PatientDoctor = require('./patientDoctor');

// associations
User.hasMany(Patient, { foreignKey: 'createdById', as: 'patients' });
Patient.belongsTo(User, { foreignKey: 'createdById', as: 'createdBy' });

Patient.belongsToMany(Doctor, { through: PatientDoctor, foreignKey: 'patientId', otherKey: 'doctorId', as: 'doctors' });
Doctor.belongsToMany(Patient, { through: PatientDoctor, foreignKey: 'doctorId', otherKey: 'patientId', as: 'patients' });

module.exports = {
  sequelize,
  User,
  Patient,
  Doctor,
  PatientDoctor
};
