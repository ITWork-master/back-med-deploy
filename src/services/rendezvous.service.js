const prisma = require('../lib/prisma');

class RendezVousService {
  static async createRendezVous(data) {
    return prisma.rendezVous.create({ data });
  }

  static async getRendezVous(filters = {}) {
    const { date, statut, medecinId } = filters;
    const where = {};
    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0); 
      
      const endOfDay = new Date(date);
      endOfDay.setDate(endOfDay.getDate() + 1);
      endOfDay.setHours(0, 0, 0, 0); 
      
      where.dateHeure = {
        gte: startOfDay,
        lt: endOfDay,
      };
    }
    if (statut) {
      where.statut = statut;
    }
    if (medecinId) {
      where.medecinId = parseInt(medecinId);
    }

    return prisma.rendezVous.findMany({
      where,
      include: {
        patient: {
          select: { nom: true, prenom: true }
        },
        medecin: {
          select: { nom: true, prenom: true }
        },
      },
      orderBy: { dateHeure: 'asc' },
    });
  }

  static async updateRendezVous(id, data) {
    const rendezVousId = parseInt(id, 10);
    if (isNaN(rendezVousId)) {
      throw new Error("ID invalide");
    }

    const rendezVous = await prisma.rendezVous.update({
      where: { id: rendezVousId },
      data,
    });
    return rendezVous;
  }

  static async deleteRendezVous(id) {
    const rendezVousId = parseInt(id, 10);
    if (isNaN(rendezVousId)) {
      throw new Error("ID invalide");
    }

    await prisma.rendezVous.delete({
      where: { id: rendezVousId },
    });
  }
}

module.exports = RendezVousService;