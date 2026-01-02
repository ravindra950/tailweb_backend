const router = require("express").Router();
const { signup, login } = require("../Controllers/authController");

// Signup
router.post("/signup", signup);

// Login
router.post("/login", login);

module.exports = router;
