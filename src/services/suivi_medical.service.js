const prisma = require("../lib/prisma");

class SuiviMedicalService {
  static async createSuiviMedical({ fichierConsultationId, typeSuivi, details, dateSuivi }) {
    const suiviMedical = await prisma.suiviMedical.create({
      data: {
        fichierConsultationId,
        typeSuivi,
        details,
        dateSuivi: new Date(dateSuivi),
      },
    });

    return suiviMedical;
  }

  static async getSuiviMedicalById({ id }) {
    const suiviMedicalId = parseInt(id, 10);
    if (isNaN(suiviMedicalId)) {
      throw new Error("ID invalide");
    }

    const suiviMedical = await prisma.suiviMedical.findUnique({
      where: { id: suiviMedicalId },
      select: {
        fichierConsultationId: true,
        typeSuivi: true,
        details: true,
        dateSuivi: true,
      },
    });

    if (!suiviMedical) throw new Error("Suivi médical non trouvé");
    return suiviMedical;
  }

  static async getAllSuivisMedical() {
    const suivisMedical = await prisma.suiviMedical.findMany({
      select: {
        fichierConsultationId: true,
        typeSuivi: true,
        details: true,
        dateSuivi: true,
      },
    });
    return suivisMedical;
  }

  static async updateSuiviMedical({ id }, data) {
    const suiviMedicalId = parseInt(id, 10);
    if (isNaN(suiviMedicalId)) {
      throw new Error("ID invalide");
    }

    const suiviMedical = await prisma.suiviMedical.update({
      where: { id: suiviMedicalId },
      data,
    });
    return suiviMedical;
  }

  static async deleteSuiviMedical({ id }) {
    const suiviMedicalId = parseInt(id, 10);
    if (isNaN(suiviMedicalId)) {
      throw new Error("ID invalide");
    }

    await prisma.suiviMedical.delete({
      where: { id: suiviMedicalId },
    });
  }
}

module.exports = SuiviMedicalService;
