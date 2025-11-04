const prisma = require("../lib/prisma.js");
const PasswordUtils = require("../utils/password.util.js");
const generateToken = require("../utils/jwt.util.js");

class AuthService {
  static async register({ nom, prenom, email, mot_de_passe, role }) {
    const existing = await prisma.utilisateur.findUnique({ where: { email } });
    if (existing) throw new Error("Utilisateur déjà existant"); 
    //password validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(mot_de_passe)) {
      throw new Error(
        "Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre.",
      );
    }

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
      token: generateToken({ id: user.id, role: user.role }),
    };
  }

  static async login({ email, mot_de_passe }) {
    const user = await prisma.utilisateur.findUnique({ where: { email } });
    if (!user) throw new Error("Email ou mot de passe invalide");

    const isValid = await PasswordUtils.verifyPassword(
      mot_de_passe,
      user.mot_de_passe,
    );
    if (!isValid) throw new Error("Email ou mot de passe invalide");

    if (!user.isActive) throw new Error("Compte désactivé");

    return {
      id: user.id,
      email: user.email,
      token: generateToken({ id: user.id, role: user.role }),
    };
  }
  static async changePassword(id, oldPassword, newPassword) {
    const userId = parseInt(id, 10);
    if (isNaN(userId)) {
      throw new Error("ID invalide");
    }

    const user = await prisma.utilisateur.findUnique({
      where: { id: userId },
    });
    if (!user) throw new Error("Utilisateur non trouvé");

    const isValid = await PasswordUtils.verifyPassword(
      oldPassword,
      user.mot_de_passe,
    );
    if (!isValid) throw new Error("Mot de passe actuel invalide");

    const hashedNewPassword = await PasswordUtils.hashPassword(newPassword);

    await prisma.utilisateur.update({
      where: { id: userId },
      data: { mot_de_passe: hashedNewPassword },
    });

    return { message: "Mot de passe modifié avec succès" };
  }
}

module.exports = AuthService;
