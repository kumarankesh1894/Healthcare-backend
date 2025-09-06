const { Patient, Doctor, PatientDoctor } = require('../models');

exports.createMapping = async (req, res, next) => {
  try {
    const { patient, doctor } = req.body;
    // validate existence
    const p = await Patient.findByPk(patient);
    const d = await Doctor.findByPk(doctor);
    if(!p || !d) return res.status(404).json({ message: 'Patient or Doctor not found' });

    const mapping = await PatientDoctor.create({ patientId: patient, doctorId: doctor });
    res.status(201).json(mapping);
  } catch (err) {
    // handle unique constraint error gracefully
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'Mapping already exists' });
    }
    next(err);
  }
};

exports.getMappings = async (req, res, next) => {
  try {
    const mappings = await PatientDoctor.findAll({ order: [['createdAt','DESC']] });
    res.json(mappings);
  } catch (err) { next(err); }
};

exports.getDoctorsForPatient = async (req, res, next) => {
  try {
    const { patientId } = req.params;
    const patient = await Patient.findByPk(patientId, { include: [{ model: Doctor, as: 'doctors' }] });
    if(!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient.doctors);
  } catch (err) { next(err); }
};

exports.deleteMapping = async (req, res, next) => {
  try {
    const mapping = await PatientDoctor.findByPk(req.params.id);
    if(!mapping) return res.status(404).json({ message: 'Mapping not found' });
    await mapping.destroy();
    res.json({ message: 'Mapping deleted' });
  } catch (err) { next(err); }
};
