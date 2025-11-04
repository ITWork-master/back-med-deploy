const fichierConsultationService = require("../services/fichier_consultation.service");

exports.createFichierConsultation = async (req, res) => {
  try {
    const consultation = await fichierConsultationService.createFichierConsultation(req.body);
    res.status(201).json(consultation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllFichiersConsultation = async (req, res) => {
  try {
    const consultations = await fichierConsultationService.getAllFichiersConsultation();
    res.status(200).json(consultations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getFichierConsultationById = async (req, res) => {
  try {
    const consultation = await fichierConsultationService.getFichierConsultationById(req.params.id);
    if (!consultation) return res.status(404).json({ message: "Consultation non trouvée" });
    res.status(200).json(consultation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateFichierConsultation = async (req, res) => {
  try {
    const consultation = await fichierConsultationService.updateFichierConsultation(req.params.id, req.body);
    res.status(200).json(consultation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteFichierConsultation = async (req, res) => {
  try {
    await fichierConsultationService.deleteFichierConsultation(req.params.id);
    res.status(204).json({ message: "Consultation supprimée" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
