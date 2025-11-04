const suiviMedicalService = require("../services/suivi_medical.service.js");


exports.createSuiviMedical = async (req, res) => {
  try {
    const suiviMedical = await suiviMedicalService.createSuiviMedical(req.body);
    res.status(201).json(suiviMedical);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getSuiviMedicalById = async (req, res) => {
  try {
    const suiviMedical = await suiviMedicalService.getSuiviMedicalById(req.params);
    if (!suiviMedical) return res.status(404).json({ error: 'suivi medical non trouve' });
    res.status(200).json(suiviMedical);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllSuivisMedical = async (req, res) => {
  try {
    const suiviMedical = await suiviMedicalService.getAllSuivisMedical();
    res.status(200).json(suiviMedical);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateSuiviMedical = async (req, res) => {
  try {
    const suiviMedical = await suiviMedicalService.updateSuiviMedical(req.params, req.body);
    res.status(200).json(suiviMedical);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteSuiviMedical = async (req, res) => {
  try {
    await suiviMedicalService.deleteSuiviMedical(req.params);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
