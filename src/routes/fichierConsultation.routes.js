const express = require("express");
const router = express.Router();
const fichierConsultationController = require("../controllers/fichierConsultation.controller");
const authenticate = require("../middlewares/auth.middleware.js");

router.post("/create", authenticate, fichierConsultationController.createFichierConsultation);
router.get("/", authenticate, fichierConsultationController.getAllFichiersConsultation);
router.get("/:id", authenticate, fichierConsultationController.getFichierConsultationById);
router.put("/:id", authenticate, fichierConsultationController.updateFichierConsultation);
router.delete("/:id", authenticate, fichierConsultationController.deleteFichierConsultation);

module.exports = router;
