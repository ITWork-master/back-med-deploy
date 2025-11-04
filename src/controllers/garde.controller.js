const gardeService = require('../services/garde.service');

exports.createGarde = async (req, res) => {
  try {
    const garde = await gardeService.createGarde(req.body);
    res.status(201).json(garde);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getGardes = async (req, res) => {
  try {
    const { year, month } = req.query;
    if (!year || !month) {
      return res.status(400).json({ error: "Les paramètres 'year' et 'month' sont requis." });
    }
    const gardes = await gardeService.getGardes({ year: parseInt(year), month: parseInt(month) });
    res.status(200).json(gardes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateGarde = async (req, res) => {
  try {
    const garde = await gardeService.updateGarde(req.params.id, req.body);
    res.status(200).json(garde);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteGarde = async (req, res) => {
  try {
    await gardeService.deleteGarde(req.params.id);
    res.status(204).json({ message: 'Garde supprimé' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};