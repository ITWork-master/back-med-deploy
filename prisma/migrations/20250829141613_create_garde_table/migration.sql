-- CreateEnum
CREATE TYPE "type_garde_enum" AS ENUM ('JOUR', 'NUIT', 'WEEK_END');

-- CreateTable
CREATE TABLE "gardes" (
    "id" SERIAL NOT NULL,
    "medecinId" INTEGER NOT NULL,
    "dateDebut" TIMESTAMP(3) NOT NULL,
    "dateFin" TIMESTAMP(3) NOT NULL,
    "type_garde" "type_garde_enum" NOT NULL,

    CONSTRAINT "gardes_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "gardes" ADD CONSTRAINT "gardes_medecinId_fkey" FOREIGN KEY ("medecinId") REFERENCES "utilisateurs"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
