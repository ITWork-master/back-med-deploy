const express = require("express");
const fs = require("fs");
const path = require("path");
const morgan = require("morgan");
const prisma = require("./lib/prisma");
const cors = require("cors");
const helmet = require("helmet");
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const patientRoutes = require('./routes/patient.routes');
const suiviMedicalRoutes = require('./routes/suivi_medical.routes');                                       
const dossierMedicalRoutes = require('./routes/dossier_medical.routes');
const reportRoutes = require('./routes/report_generation.routes');
const gardeRoutes = require('./routes/garde.routes');
const rendezvousRoutes = require('./routes/rendezvous.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const actionLoggerRoutes = require("./routes/actionLogger.routes");
const fichierConsultationRoutes = require("./routes/fichierConsultation.routes");

require("dotenv").config();

// Chemin vers le fichier de log
const accessLogStream = fs.createWriteStream(
  path.join(__dirname, "access.log"),
  { flags: "a" } // "a" = append (ajoute sans écraser)
);

//Initialize the express application
const app = express();
// Middleware for security headers
app.use(helmet());  
// Middleware for CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:3000", 
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
}));
const PORT = process.env.PORT || 3000;

require("dotenv").config();

// Middleware to parse URL-encoded bodies like form submissions
app.use(express.urlencoded({ extended: true }));
// Middleware to parse JSON bodies
app.use(express.json());

app.use("/downloads", express.static(path.join(__dirname, "downloads"))); 

// Test route
app.get("/test-db", async (req, res) => {
  try {
    const utilisateurs = await prisma.utilisateur.findMany();
    res.json(utilisateurs);
    console.log("Connexion à la base de données réussie !");
  } catch (error) {
    console.error("Erreur de connexion à la base :", error);
    res.status(500).json({ message: "Erreur base de données" });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/suiviMedical', suiviMedicalRoutes);
app.use('/api/dossierMedical', dossierMedicalRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/gardes', gardeRoutes);
app.use('/api/rendezvous', rendezvousRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use("/api/actions", actionLoggerRoutes);
app.use("/api/fichierConsultation", fichierConsultationRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



// Format personnalisé de Morgan
morgan.token("date", () => new Date().toISOString()); // Date ISO
morgan.token("ip", (req) => req.ip || req.socket.remoteAddress); // IP client

app.use(
  morgan(
    ':method :url :status :res[content-length] - :response-time ms | IP: :ip | Date: :date',
    { stream: accessLogStream }
  )
);