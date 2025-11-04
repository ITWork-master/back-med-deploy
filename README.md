# 🏥 Gestion des Dossiers Médicaux

Ce projet est une application destinée à gérer les dossiers médicaux des patients dans un centre de santé. Il permet d’enregistrer les patients, de suivre leurs consultations médicales et d'assurer un suivi personnalisé dans un cadre sécurisé et structuré.

---

## 📚 Sommaire

- [Objectifs](#objectifs)
- [Fonctionnalités principales](#fonctionnalités-principales)
- [Architecture de la base de données](#architecture-de-la-base-de-données)
- [Structure des tables](#structure-des-tables)
- [Installation](#installation)
- [Données de test (optionnel)](#données-de-test-optionnel)
- [Sécurité et rôles](#sécurité-et-rôles)

---

## 🎯 Objectifs

- Informatiser la gestion des patients dans un établissement médical
- Garantir un accès rapide et structuré aux dossiers médicaux
- Offrir une interface utilisateur par rôle (secrétaire, infirmière, médecin-chef)
- Assurer un historique clair des consultations et suivis médicaux

---

## ⚙️ Fonctionnalités principales

- Enregistrement d’un patient à sa première visite
- Création automatique d’un dossier médical unique par patient
- Ajout de fichiers de consultation pour chaque épisode de soin
- Suivi médical des pathologies, grossesses, ou cycles
- Authentification sécurisée avec gestion des rôles

---

## 🧱 Architecture de la base de données

- **PostgreSQL**
- Conception relationnelle avec contraintes d’intégrité
- Utilisation de types `ENUM` pour sécuriser les rôles et types de consultations

---

## 🗃️ Structure des tables

| Table                  | Description                                                |
|------------------------|------------------------------------------------------------|
| `utilisateurs`         | Contient les utilisateurs du système et leurs rôles        |
| `patients`             | Informations personnelles des patients                     |
| `dossiers_medicaux`    | Dossier unique par patient, créé à la première visite       |
| `fichiers_consultation`| Fichiers liés aux consultations (nouvelle ou suivi)        |
| `suivi_medical`        | Détails spécifiques sur le suivi médical (grossesse, etc.) |

---

## 📦 Installation

### 1. Pré-requis

- PostgreSQL installé
- Accès à un terminal ou un outil comme **pgAdmin**
- Un utilisateur PostgreSQL avec privilèges

### 2. Étapes

```bash
# Étape 1 : Cloner le dépôt (si applicable)
git clone https://github.com/votre-utilisateur/gestion-patients.git

# Étape 2 : Se connecter à PostgreSQL
psql -U votre_utilisateur

# Étape 3 : Exécuter le script SQL
\i chemin/vers/gestion_patients_schema.sql
