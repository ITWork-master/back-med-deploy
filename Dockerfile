FROM node:18-alpine

WORKDIR /app

# Copier les fichiers de configuration
COPY package.json ./
COPY pnpm-lock.yaml* ./

# Installer pnpm et les dépendances
RUN npm install -g pnpm@10.18.1
RUN pnpm install

# Copier le code source
COPY . .

# Générer le client Prisma
RUN npx prisma generate

# Exposer le port
EXPOSE 3000

# Commande de démarrage
CMD ["pnpm", "start"]
