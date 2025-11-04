const express = require('express');
const router = express.Router();
const suiviMedicalcontroller = require('../controllers/suivi_medical.controller');
const authenticate = require("../middlewares/auth.middleware.js");

router.post('/create', authenticate,  suiviMedicalcontroller.createSuiviMedical);
router.get('/:id', authenticate,  suiviMedicalcontroller.getSuiviMedicalById);
router.get('/', authenticate,  suiviMedicalcontroller.getAllSuivisMedical);
router.put('/:id', authenticate,  suiviMedicalcontroller.updateSuiviMedical);
router.delete('/:id', authenticate,  suiviMedicalcontroller.deleteSuiviMedical);

module.exports = router;
