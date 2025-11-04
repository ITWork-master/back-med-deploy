const patientService = require("../services/patient.service.js");

exports.createPatient = async (req, res) => {
    try{
        const patient = await patientService.createPatient(req.body);
        res.status(201).json(patient);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
},

exports.getPatientById = async (req, res) => {
    try {
        const patient = await patientService.getPatientById(req.params.id);
        if (!patient) {
            return res.status(404).json({ message: 'Patient non trouvé' });
        }
        res.status(200).json(patient);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
},

exports.getAllPatient = async (req, res) => {
    try {
        const patients = await patientService.getAllPatients();
        res.status(200).json(patients);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updatePatient = async (req, res) => {
    try {
        const patient = await patientService.updatePatient(req.params.id, req.body);
        res.status(200).json(patient)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
},

exports.deletePatient = async (req, res) => {
    try {
        await patientService.deletePatient(req.params.id);
        res.status(204).json({ message: 'Patient supprimé' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}