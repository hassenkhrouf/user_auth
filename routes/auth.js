const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");

// Demo-only in-memory store. Restarting the server clears every account.
const users = [];

// Health check for the auth router
router.get("/", (req, res) => {
  res.json({ message: "Auth route is working" });
});

// Register a user
router.post("/register", async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  if (users.some((user) => user.email === email)) {
    return res.status(409).json({ message: "User already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  users.push({ email, passwordHash });

  res.status(201).json({ message: "User registered" });
});

// Log in a user
router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  const user = users.find((candidate) => candidate.email === email);

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const passwordMatches = await bcrypt.compare(password || "", user.passwordHash);

  if (!passwordMatches) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successful" });
});

module.exports = router;
