const actionLoggerService = require("../services/actionLogger.service");

exports.getAllActions = async (req, res) => {
  try {
    const actions = await actionLoggerService.getAllActions();
    res.status(200).json(actions);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteActionById = async (req, res) => {
  try {
    await actionLoggerService.deleteActionById(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteActionsByIds = async (req, res) => {
  try {
    // Accepter soit body JSON, soit query ?ids=1,2,3
    let ids = req.body.ids || req.query.ids;

    if (typeof ids === "string") {
      ids = ids.split(","); // cas query string
    }

    if (!ids || ids.length === 0) {
      return res.status(400).json({ error: "Veuillez fournir des IDs valides" });
    }

    const result = await actionLoggerService.deleteActionsByIds(ids);

    return res.status(200).json({
      message: "Actions supprimées avec succès",
      count: result.count,
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

