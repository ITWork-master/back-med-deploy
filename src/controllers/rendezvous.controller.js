const rendezvousService = require('../services/rendezvous.service');

exports.createRendezVous = async (req, res) => {
  try {
    const rendezvous = await rendezvousService.createRendezVous(req.body);
    res.status(201).json(rendezvous);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getRendezVous = async (req, res) => {
  try {
    const { date, statut, medecinId } = req.query;
    const filters = { date, statut, medecinId };
    const rendezvous = await rendezvousService.getRendezVous(filters);
    res.status(200).json(rendezvous);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateRendezVous = async (req, res) => {
    try {
        const rendezvous = await rendezvousService.updateRendezVous(req.params.id, req.body);
        res.status(200).json(rendezvous)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
},

exports.deleteRendezVous = async (req, res) => {
    try {
        await rendezvousService.deleteRendezVous(req.params.id);
        res.status(204).json({ message: 'RendezVous supprimé' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}