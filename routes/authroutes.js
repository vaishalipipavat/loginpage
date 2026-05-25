import express from "express";
const router = express.Router();
import { login, register, logout } from "../controller/authcontroller.js";
import { isLoggedIn, isAdmin } from "../middleware/authmiddleware.js";
// Pages
router.get("/login", (req, res) => res.render("login"));
router.get("/register", (req, res) => {
  res.render("register");
});

// Auth
router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);

// Protected
router.get("/dashboard", isLoggedIn, (req, res) => {
  res.render("dashboard", { user: req.user });
});

router.get("/admin", isLoggedIn, isAdmin, (req, res) => {
  res.render("admin", { user: req.user });
});

export default router;
