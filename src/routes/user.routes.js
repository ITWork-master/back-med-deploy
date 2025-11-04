const express = require("express");
const router = express.Router();
const authenticate = require("../middlewares/auth.middleware.js");
const {
  createUser,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser,
  toggleUserStatus,
} = require("../controllers/user.controller.js");

router.post("/create", authenticate, createUser);
router.get("/allUsers", authenticate, getAllUsers);
router.get("/:id", authenticate, getUserById);
router.put("/:id", authenticate, updateUser);
router.delete("/:id", authenticate, deleteUser);
router.patch("/:id/toggleStatus",  toggleUserStatus);

module.exports = router;
