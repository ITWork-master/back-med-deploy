const prisma = require("../lib/prisma");
const PasswordUtils = require("../utils/password.util");

class UserService {
  static async createUser({ nom, prenom, email, mot_de_passe, role }) {
    const existing = await prisma.utilisateur.findUnique({ where: { email } });
    if (existing) throw new Error("Utilisateur déjà existant");
    const hashedPassword = await PasswordUtils.hashPassword(mot_de_passe);

    const user = await prisma.utilisateur.create({
      data: {
        nom,
        prenom,
        email,
        mot_de_passe: hashedPassword,
        role,
      },
    });

    return {
      id: user.id,
      email: user.email,
      role: user.role,
    };
  }
  static async getUserById(id) {
    const userId = parseInt(id, 10);
    if (isNaN(userId)) {
      throw new Error("ID invalide");
    }

    const user = await prisma.utilisateur.findUnique({
      where: { id: userId },
      select: {
        id: true,
        nom: true,
        prenom: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) throw new Error("Utilisateur non trouvé");
    return user;
  }

  static async getAllUsers() {
    const users = await prisma.utilisateur.findMany({
      select: {
        id: true,
        nom: true,
        prenom: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return users;
  }

  static async updateUser(id, data) {
    const userId = parseInt(id, 10);
    if (isNaN(userId)) {
      throw new Error("ID invalide");
    }    
    const user = await prisma.utilisateur.update({
      where: { id: userId },
      data,
    });
    return user;
  }

  static async deleteUser(id) {
    const userId = parseInt(id, 10);
    if (isNaN(userId)) {
      throw new Error("ID invalide");
    }

    await prisma.utilisateur.delete({
      where: { id: userId },
    });
  }
  //activate or deactivate a user account
  static async toggleUserActiveStatus(id, isActive) {
    const userId = parseInt(id, 10);
    if (isNaN(userId)) {
      throw new Error("ID invalide");
    }
    const user = await prisma.utilisateur.findUnique({
      where: { id: userId },
    });
    if (!user) throw new Error("Utilisateur non trouvé");
    const updatedUser = await prisma.utilisateur.update({
      where: { id: userId },
      data: { isActive },
    });
    return {
      id: updatedUser.id,
      email: updatedUser.email,
      isActive: updatedUser.isActive,
    };
  }
}
module.exports = UserService;
