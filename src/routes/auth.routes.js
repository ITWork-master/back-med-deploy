const express = require("express");
const {
  register,
  login,
  changePassword,
} = require("../controllers/auth.controller.js");
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.patch("/:id/changePassword", changePassword);

module.exports = router;
