const prisma = require("../lib/prisma");

class actionLoggerService {
  static async getAllActions() {
    return prisma.historiqueAction.findMany({
      select: {
        id: true,
        type: true,
        action: true,
        entityType: true,
        entityId: true,
        details: true,
        dateAction: true,
        utilisateur: {
          select: {
            id: true,
            nom: true,
            prenom: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: {
        dateAction: "desc",
      },
    });
  }

  static async deleteActionById(id) {
    const actionId = parseInt(id, 10);
    if (isNaN(actionId)) {
      throw new Error("ID invalide");
    }
    return prisma.historiqueAction.delete({
      where: { id: actionId },
    });
  }

  // Delete multiple actions
  static async deleteActionsByIds(ids) {
    const actionIds = ids
      .map((id) => parseInt(id, 10))
      .filter((id) => !isNaN(id));
    if (actionIds.length === 0) {
      throw new Error("Aucun ID valide fourni");
    }
    return prisma.historiqueAction.deleteMany({
      where: { id: { in: actionIds } },
    });
  }
}

module.exports = actionLoggerService;
