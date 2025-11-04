const prisma = require("../lib/prisma");

class PatientService {
    static async createPatient({ nom, prenom, dateNaissance, sexe, adresse }) {
        const patient = await prisma.patient.create({
            data: {
                nom,
                prenom,
                dateNaissance,
                sexe,
                adresse,
            },
        });

        return patient
    }

    static async getPatientById(id) {
        const patientId = parseInt(id, 10);
        if (isNaN(patientId)) {
          throw new Error("ID invalide");
        }

        const patient = await prisma.patient.findUnique({
          where: { id: patientId },
          select: {
            id: true,
            nom: true,
            prenom: true,
            dateNaissance: true,
            sexe: true,
            adresse: true,
          },
        });

        if (!patient) throw new Error("patient non trouvé");
        return patient;
    }

    static async getAllPatients() {
        const patients = await prisma.patient.findMany({
          select: {
            id: true,
            nom: true,
            prenom: true,
            dateNaissance: true,
            sexe: true,
            adresse: true,
            dateCreation: true,
          },
        });
        return patients;
    }

  static async updatePatient(id, data) {
    const patientId = parseInt(id, 10);
    if (isNaN(patientId)) {
      throw new Error("ID invalide");
    }

    const patient = await prisma.patient.update({
      where: { id: patientId },
      data,
    });
    return patient;
  }

  static async deletePatient(id) {
    const patientId = parseInt(id, 10);
    if (isNaN(patientId)) {
      throw new Error("ID invalide");
    }

    await prisma.patient.delete({
      where: { id: patientId },
    });
  }

}

module.exports = PatientService