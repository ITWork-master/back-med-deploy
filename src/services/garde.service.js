const prisma = require('../lib/prisma');

class GardeService {
  static async createGarde(data) {
    return prisma.garde.create({ data });
  }

  static async getGardes({ year, month }) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);

    return prisma.garde.findMany({
      where: {
        dateDebut: {
          gte: startDate,
          lt: endDate,
        },
      },
      include: {
        medecin: {
          select: {
            id: true,
            nom: true,
            prenom: true,
          }
        },
      },
      orderBy: {
        dateDebut: 'asc',
      },
    });
  }

  static async updateGarde(id, data) {
    const gardeId = parseInt(id, 10);
    if (isNaN(gardeId)) {
      throw new Error("ID invalide");
    }

    const patient = await prisma.garde.update({
      where: { id: gardeId },
      data,
    });
    return patient;
  }

  static async deleteGarde(id) {
    const gardeId = parseInt(id, 10);
    if (isNaN(gardeId)) {
      throw new Error("ID invalide");
    }

    await prisma.garde.delete({
      where: { id: gardeId },
    });
  }
}

module.exports = GardeService;