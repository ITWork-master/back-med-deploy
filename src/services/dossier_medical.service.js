const prisma = require("../lib/prisma");

class DossierMedicalService {
    static async createDossierMedical({ patientId, dateCreation, creePar }) {
        const dossierMedical = await prisma.dossierMedical.create({
            data: {
                patientId,
                dateCreation,
                creePar,
            },
        });

        return dossierMedical
    }

    static async getDossierMedicalById(id) {
        const dossierMedicalId = parseInt(id, 10);
        if (isNaN(dossierMedicalId)) {
          throw new Error("ID invalide");
        }

        const dossierMedical = await prisma.dossierMedical.findUnique({
          where: { id: dossierMedicalId },
          select: {
            patientId: true,
            dateCreation: true,
            creePar: true,
          },
        });

        if (!dossierMedical) throw new Error("dossierMedical non trouvé");
        return dossierMedical;
    }

    static async getAllDossierMedicals() {
        const dossierMedicals = await prisma.dossierMedical.findMany({
          select: {
            id : true,
            patientId: true,
            dateCreation: true,
            creePar: true,
          },
        });
        return dossierMedicals;
    }

  static async updateDossierMedical(id, data) {
    const dossierMedicalId = parseInt(id, 10);
    if (isNaN(dossierMedicalId)) {
      throw new Error("ID invalide");
    }

    const dossierMedical = await prisma.dossierMedical.update({
      where: { id: dossierMedicalId },
      data,
    });
    return dossierMedical;
  }

  static async deleteDossierMedical(id) {
    const dossierMedicalId = parseInt(id, 10);
    if (isNaN(dossierMedicalId)) {
      throw new Error("ID invalide");
    }

    await prisma.dossierMedical.delete({
      where: { id: dossierMedicalId },
    });
  }

}

module.exports = DossierMedicalService