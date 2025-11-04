-- CreateEnum
CREATE TYPE "role_utilisateur" AS ENUM ('Secretaire', 'Infirmiere', 'Medecin-Chef');

-- CreateEnum
CREATE TYPE "type_consultation_enum" AS ENUM ('Nouvelle', 'Suivi');

-- CreateEnum
CREATE TYPE "type_suivi_enum" AS ENUM ('Grossesse', 'Cycle', 'Pathologie Chronique');

-- CreateTable
CREATE TABLE "utilisateurs" (
    "id" SERIAL NOT NULL,
    "nom" VARCHAR(100) NOT NULL,
    "prenom" VARCHAR(100) NOT NULL,
    "email" VARCHAR(150) NOT NULL,
    "mot_de_passe" TEXT NOT NULL,
    "role" "role_utilisateur" NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "utilisateurs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "patients" (
    "id" SERIAL NOT NULL,
    "nom" VARCHAR(100) NOT NULL,
    "prenom" VARCHAR(100) NOT NULL,
    "date_naissance" DATE NOT NULL,
    "sexe" VARCHAR(10),
    "adresse" TEXT,
    "date_creation" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "patients_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dossiers_medicaux" (
    "id" SERIAL NOT NULL,
    "patient_id" INTEGER NOT NULL,
    "date_creation" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "cree_par" INTEGER,

    CONSTRAINT "dossiers_medicaux_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fichiers_consultation" (
    "id" SERIAL NOT NULL,
    "dossier_id" INTEGER NOT NULL,
    "motif_consultation" TEXT NOT NULL,
    "diagnostic" TEXT,
    "prescriptions" TEXT,
    "observations" TEXT,
    "type_consultation" "type_consultation_enum" NOT NULL,
    "date_consultation" TIMESTAMP(6) DEFAULT CURRENT_TIMESTAMP,
    "cree_par" INTEGER,

    CONSTRAINT "fichiers_consultation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "suivi_medical" (
    "id" SERIAL NOT NULL,
    "fichier_consultation_id" INTEGER NOT NULL,
    "type_suivi" "type_suivi_enum" NOT NULL,
    "details" TEXT,
    "date_suivi" DATE NOT NULL,

    CONSTRAINT "suivi_medical_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "utilisateurs_email_key" ON "utilisateurs"("email");

-- CreateIndex
CREATE INDEX "idx_patients_nom_prenom" ON "patients"("nom", "prenom");

-- CreateIndex
CREATE UNIQUE INDEX "dossiers_medicaux_patient_id_key" ON "dossiers_medicaux"("patient_id");

-- CreateIndex
CREATE INDEX "idx_consultation_dossier_id" ON "fichiers_consultation"("dossier_id");

-- CreateIndex
CREATE INDEX "idx_suivi_consultation_id" ON "suivi_medical"("fichier_consultation_id");

-- AddForeignKey
ALTER TABLE "dossiers_medicaux" ADD CONSTRAINT "dossiers_medicaux_cree_par_fkey" FOREIGN KEY ("cree_par") REFERENCES "utilisateurs"("id") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "dossiers_medicaux" ADD CONSTRAINT "dossiers_medicaux_patient_id_fkey" FOREIGN KEY ("patient_id") REFERENCES "patients"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "fichiers_consultation" ADD CONSTRAINT "fichiers_consultation_cree_par_fkey" FOREIGN KEY ("cree_par") REFERENCES "utilisateurs"("id") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "fichiers_consultation" ADD CONSTRAINT "fichiers_consultation_dossier_id_fkey" FOREIGN KEY ("dossier_id") REFERENCES "dossiers_medicaux"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "suivi_medical" ADD CONSTRAINT "suivi_medical_fichier_consultation_id_fkey" FOREIGN KEY ("fichier_consultation_id") REFERENCES "fichiers_consultation"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
