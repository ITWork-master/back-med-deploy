const dossierMedicalService = require("../services/dossier_medical.service");

exports.createDossierMedical = async (req, res) => {
    try{
        const dossierMedical = await dossierMedicalService.createDossierMedical(req.body);
        res.status(201).json(dossierMedical);
    } catch (error) {
        res.status(500).json({ error : error.message });
    }
},

exports.getDossierMedicalById = async (req, res) => {
    try {
        const dossierMedical = await dossierMedicalService.getDossierMedicalById(req.params.id);
        if (!dossierMedical) {
            return res.status(404).json({ message: 'DossierMedical non trouvé' });
        }
        res.status(200).json(dossierMedical);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
},

exports.getAllDossierMedical = async (req, res) => {
    try {
        const dossierMedicals = await dossierMedicalService.getAllDossierMedicals();
        res.status(200).json(dossierMedicals);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateDossierMedical = async (req, res) => {
    try {
        const dossierMedical = await dossierMedicalService.updateDossierMedical(req.params.id, req.body);
        res.status(200).json(dossierMedical)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
},

exports.deleteDossierMedical = async (req, res) => {
    try {
        await DossierMedicalService.deleteDossierMedical(req.params.id);
        res.status(204).json({ message: 'DossierMedical supprimé' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}