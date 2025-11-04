-- CreateEnum
CREATE TYPE "statut_rendez_vous" AS ENUM ('PROGRAMME', 'CONFIRME', 'ANNULE', 'TERMINE', 'ABSENT');

-- CreateTable
CREATE TABLE "rendez_vous" (
    "id" SERIAL NOT NULL,
    "patient_id" INTEGER NOT NULL,
    "medecin_id" INTEGER NOT NULL,
    "date_heure" TIMESTAMP(3) NOT NULL,
    "motif" TEXT NOT NULL,
    "statut" "statut_rendez_vous" NOT NULL,
    "notes" TEXT,
    "duree" INTEGER DEFAULT 30,

    CONSTRAINT "rendez_vous_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "rendez_vous" ADD CONSTRAINT "rendez_vous_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "patients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "rendez_vous" ADD CONSTRAINT "rendez_vous_medecin_id_fkey" FOREIGN KEY ("medecin_id") REFERENCES "utilisateurs"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
