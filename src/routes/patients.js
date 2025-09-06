const express = require('express');
const router = express.Router();
const patientsController = require('../controllers/patientsController');
const auth = require('../middlewares/authmiddleware');
const { body } = require('express-validator');

router.post('/', auth, body('name').notEmpty(), patientsController.createPatient);
router.get('/', auth, patientsController.getPatients);
router.get('/:id', auth, patientsController.getPatientById);
router.put('/:id', auth, patientsController.updatePatient);
router.delete('/:id', auth, patientsController.deletePatient);

module.exports = router;
