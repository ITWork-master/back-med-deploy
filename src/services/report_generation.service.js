const prisma = require("../lib/prisma");
const { jsPDF } = require("jspdf");
const fs = require('fs');
const path = require("path");

class ReportService {
    static async getReportData({ type, year, month, week }) {
        let startDate, endDate;
        
        if (type === "mensuel") {
          startDate = new Date(year, month - 1, 1);
          endDate = new Date(year, month, 1);
        } else if (type === "hebdomadaire") {
          const firstDayOfYear = new Date(year, 0, 1);
          startDate = new Date(firstDayOfYear.setDate(firstDayOfYear.getDate() + (week - 1) * 7));
          startDate.setDate(startDate.getDate() - startDate.getDay() + 1);
          endDate = new Date(startDate);
          endDate.setDate(startDate.getDate() + 6);
        } else {
          throw new Error("Type de rapport invalide (mensuel ou hebdomadaire attendu)");
        }

        const patients = await prisma.patient.count({
            where: {
                dateCreation: {
                    gte: startDate,
                    lt: endDate,
                },
            },
        });

        const consultations = await prisma.fichierConsultation.count({
            where: {
                dateConsultation: {
                    gte: startDate,
                    lt: endDate,
                },
            },
        });

        return { type, year, month, week, patients, consultations, startDate, endDate };
    }

    static async generatePDF(data) {
        const doc = new jsPDF();

        doc.setFontSize(18);
        doc.setFontSize(18);
        if (data.type === "mensuel") {
          doc.text(`Rapport Mensuel - ${data.month}/${data.year}`, 20, 20);
        } else {
          doc.text(`Rapport Hebdomadaire - Semaine ${data.week} (${data.year})`, 20, 20);
        }

        doc.setFontSize(12);
        doc.text(`Période: ${data.startDate.toLocaleDateString()} au ${data.endDate.toLocaleDateString()}`, 20, 30);
        doc.text(`Patients ajoutés: ${data.patients}`, 20, 50); 
        doc.text(`Consultations effectuées: ${data.consultations}`, 20, 60);

        const fileName =
            data.type === "mensuel"
              ? `rapport_Mensuel_${data.year}_${data.month}.pdf`
              : `rapport_Hebdomadaire_${data.year}_S${data.week}.pdf`;

        const filePath = path.join(__dirname, "../downloads", fileName);
        const downloadsDir = path.join(__dirname, "../downloads");
        if (!fs.existsSync(downloadsDir)) {
            fs.mkdirSync(downloadsDir, { recursive: true });
        }
        
        doc.save(filePath);
        
        return fileName;
    }
}

module.exports = ReportService;