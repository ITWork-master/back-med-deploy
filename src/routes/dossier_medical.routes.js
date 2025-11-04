const express = require('express');
const router = express.Router();
const dossierMedicalController = require('../controllers/dossier_medical.controller');
const authenticate = require("../middlewares/auth.middleware.js");

router.post('/create', authenticate,  dossierMedicalController.createDossierMedical);
router.get('/:id', authenticate,  dossierMedicalController.getDossierMedicalById);
router.get('/', authenticate,  dossierMedicalController.getAllDossierMedical);
router.put('/:id', authenticate,  dossierMedicalController.updateDossierMedical);
router.delete('/:id', authenticate,  dossierMedicalController.deleteDossierMedical);

module.exports = router;