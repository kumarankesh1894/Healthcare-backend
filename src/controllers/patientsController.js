const { Patient } = require('../models');

exports.createPatient = async (req, res, next) => {
  try {
    const { name, age, gender, medicalHistory } = req.body;
    const patient = await Patient.create({
      name, age, gender, medicalHistory,
      createdById: req.user.id
    });
    res.status(201).json(patient);
  } catch (err) { next(err); }
};

exports.getPatients = async (req, res, next) => {
  try {
    const patients = await Patient.findAll({ where: { createdById: req.user.id }, order: [['createdAt','DESC']] });
    res.json(patients);
  } catch (err) { next(err); }
};

exports.getPatientById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findOne({ where: { id, createdById: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (err) { next(err); }
};

exports.updatePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findOne({ where: { id, createdById: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    await patient.update(req.body);
    res.json(patient);
  } catch (err) { next(err); }
};

exports.deletePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findOne({ where: { id, createdById: req.user.id } });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    await patient.destroy();
    res.json({ message: 'Patient deleted' });
  } catch (err) { next(err); }
};
