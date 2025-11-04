// src/services/dashboard.service.js
const prisma = require("../lib/prisma");

class DashboardService {
  static async getDashboardData() {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);

    // Nombre total de patients
    const totalPatients = await prisma.patient.count();

    // Nombre de consultations totales
    const totalConsultations = await prisma.fichierConsultation.count();

    // Nouveaux patients (ce mois-ci)
    const newPatients = await prisma.patient.count({
      where: {
        dateCreation: {
          gte: startOfMonth,
          lt: endOfMonth,
        },
      },
    });

    // Nouveaux patients par jour 
    const newPatientsByDay = await prisma.patient.groupBy({
      by: ['dateCreation'],
      _count: {
        _all: true,
      },
      where: {
        dateCreation: {
          gte: startOfMonth,
          lt: endOfMonth,
        },
      },
      orderBy: {
        dateCreation: 'asc',
      },
    });

    // Nombre de consultations par jour
    const consultationsByDay = await prisma.fichierConsultation.groupBy({
      by: ['dateConsultation'],
      _count: {
        _all: true,
      },
      where: {
        dateConsultation: {
          gte: startOfMonth,
          lt: endOfMonth,
        },
      },
      orderBy: {
        dateConsultation: 'asc',
      },
    });

    // Consultations récentes (les 10 dernières)
    const recentConsultations = await prisma.fichierConsultation.findMany({
      orderBy: {
        dateConsultation: 'desc',
      },
      take: 10,
      include: {
        dossierMedical: {
          include: {
            patient: {
              select: {
                nom: true,
                prenom: true,
              },
            },
          },
        },
      },
    });

    // Historique des actions (les 10 dernières)
    const recentActions = await prisma.historiqueAction.findMany({
      orderBy: {
        dateAction: 'desc',
      },
      take: 10,
      include: {
        utilisateur: {
          select: {
            nom: true,
            prenom: true,
            role: true,
          },
        },
      },
    });

    return {
      totalPatients,
      totalConsultations,
      newPatients,
      newPatientsByDay,
      consultationsByDay,
      recentConsultations,
      recentActions,
    };
  }
}

module.exports = DashboardService;