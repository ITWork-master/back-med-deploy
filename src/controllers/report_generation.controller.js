const reportService = require("../services/report_generation.service.js");

exports.generateReport = async (req, res) => {
    try {
        const { type, year, month, week} = req.body;
        const data = await reportService.getReportData({ type, year, month, week });
        const filePath = await reportService.generatePDF(data);
        res.status(200).json({
            message: "Rapport généré avec succès",
            downloadUrl: `/downloads/${filePath}`,
        })
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};