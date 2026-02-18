const express = require("express");
const router = express.Router();
const controller = require("../controllers/auth.controller");
const { protect, authorize, isAdmin } = require("../middleware/auth.middleware");
const { body } = require("express-validator");

// Public routes
router.post("/register", [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters")
], controller.register);

router.post("/login", [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required")
], controller.login);

// Protected routes
router.get("/me", protect, controller.getMe);
router.put("/profile", protect, controller.updateProfile);
router.put("/password", protect, [
  body("currentPassword").notEmpty().withMessage("Current password is required"),
  body("newPassword").isLength({ min: 6 }).withMessage("New password must be at least 6 characters")
], controller.changePassword);
router.post("/logout", protect, controller.logout);

// Admin routes
router.get("/users", protect, isAdmin, controller.getUsers);
router.get("/users/:id", protect, isAdmin, controller.getUser);
router.put("/users/:id", protect, isAdmin, controller.updateUser);
router.delete("/users/:id", protect, isAdmin, controller.deleteUser);

module.exports = router;
