const express = require("express");
const router = express.Router();
const authenticate = require("../middlewares/auth.middleware.js");
const {
  getAllActions,
  deleteActionById,
  deleteActionsByIds,
} = require("../controllers/actionLogger.controller.js");

router.get("/all", authenticate, getAllActions);
router.delete("/:id", authenticate, deleteActionById);
router.delete("/", authenticate, deleteActionsByIds);

module.exports = router;
