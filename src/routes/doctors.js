const express = require('express');
const router = express.Router();
const doctorsController = require('../controllers/doctorsController');
const auth = require('../middlewares/authmiddleware');
const { body } = require('express-validator');

router.post('/', auth, body('name').notEmpty(), doctorsController.createDoctor);
router.get('/', auth, doctorsController.getDoctors);
router.get('/:id', auth, doctorsController.getDoctorById);
router.put('/:id', auth, doctorsController.updateDoctor);
router.delete('/:id', auth, doctorsController.deleteDoctor);

module.exports = router;
