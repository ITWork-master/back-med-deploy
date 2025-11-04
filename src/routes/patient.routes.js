const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patient.controller');
const authenticate = require("../middlewares/auth.middleware.js");

router.post('/create', authenticate,  patientController.createPatient);
router.get('/:id', authenticate,  patientController.getPatientById);
router.get('/', authenticate,  patientController.getAllPatient);
router.put('/:id', authenticate,  patientController.updatePatient);
router.delete('/:id', authenticate,  patientController.deletePatient);

module.exports = router;