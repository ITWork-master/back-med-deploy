const express = require("express");
const router = express.Router();
const reportGenerationController = require("../controllers/report_generation.controller");
const authenticate = require("../middlewares/auth.middleware.js");

router.post("/generate", authenticate, reportGenerationController.generateReport);

module.exports = router 