const prisma = require("../lib/prisma");

class FichierConsultationService {
  static async createFichierConsultation({
    dossierId,
    motifConsultation,
    diagnostic,
    prescriptions,
    observations,
    typeConsultation,
    creePar,
  }) {
    const fichierConsultation = await prisma.fichierConsultation.create({
      data: {
        dossierId,
        motifConsultation,
        diagnostic,
        prescriptions,
        observations,
        typeConsultation,
        creePar,
      },
    });

    return fichierConsultation;
  }

  static async getAllFichiersConsultation() {
    const fichierConsultations = await prisma.fichierConsultation.findMany({
      include: {
        utilisateurCreateur: true,
        dossierMedical: true,
        suivisMedicaux: true,
      },
    });
    return fichierConsultations;
  }

  static async getFichierConsultationById(id) {
    const consultationId = parseInt(id, 10);
    if (isNaN(consultationId)) throw new Error("ID invalide");

    const fichierConsultation = await prisma.fichierConsultation.findUnique({
      where: { id: consultationId },
      include: {
        utilisateurCreateur: true,
        dossierMedical: true,
        suivisMedicaux: true,
      },
    });

    if (!fichierConsultation) throw new Error("fichier consultation non trouvé");
    return fichierConsultation;
  }

  static async updateFichierConsultation(id, data) {
    const consultationId = parseInt(id, 10);
    if (isNaN(consultationId)) throw new Error("ID invalide");

    const fichierConsultation = await prisma.fichierConsultation.update({
      where: { id: consultationId },
      data,
    });
    return fichierConsultation;
  }

  static async deleteFichierConsultation(id) {
    const fichierConsultationId = parseInt(id, 10);
    if (isNaN(fichierConsultationId)) {
      throw new Error("ID invalide");
    }

    await prisma.fichierConsultation.delete({
      where: { id: fichierConsultationId },
    });
  }
}

module.exports = FichierConsultationService;
