-- CreateEnum
CREATE TYPE "action_type_enum" AS ENUM ('CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT', 'VIEW', 'OTHER');

-- CreateTable
CREATE TABLE "historique_actions" (
    "id" SERIAL NOT NULL,
    "utilisateur_id" INTEGER NOT NULL,
    "type_action" "action_type_enum" NOT NULL,
    "action" VARCHAR(255) NOT NULL,
    "entityType" VARCHAR(100),
    "entityId" INTEGER,
    "details" TEXT,
    "date_action" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "historique_actions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_historique_utilisateur_id" ON "historique_actions"("utilisateur_id");

-- AddForeignKey
ALTER TABLE "historique_actions" ADD CONSTRAINT "historique_actions_utilisateur_id_fkey" FOREIGN KEY ("utilisateur_id") REFERENCES "utilisateurs"("id") ON DELETE CASCADE ON UPDATE CASCADE;
