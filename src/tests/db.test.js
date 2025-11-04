// test-db.js
const { PrismaClient } = require('../generated/client')
const prisma = new PrismaClient();

async function testConnection() {
  try {
    
    const users = await prisma.utilisateur.findMany(); 
    console.log('Connexion réussie ✅');
    console.log('Utilisateurs trouvés :', users.length);
  } catch (error) {
    console.error('Erreur de connexion ❌ :', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
