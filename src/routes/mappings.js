const express = require('express');
const router = express.Router();
const mappingsController = require('../controllers/mappingsController');
const auth = require('../middlewares/authMiddleware');

router.post('/', auth, mappingsController.createMapping);
router.get('/', auth, mappingsController.getMappings);
router.get('/patient/:patientId', auth, mappingsController.getDoctorsForPatient);
router.delete('/:id', auth, mappingsController.deleteMapping);

module.exports = router;
