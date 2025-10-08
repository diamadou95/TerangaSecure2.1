// routes/emailRoutes.js
const express = require("express");
const router = express.Router();
const Email = require("../Models/Email");

// GET → Récupérer tous les emails
router.get("/", async (req, res) => {
  try {
    const emails = await Email.find().sort({ receivedAt: -1 });
    res.json(emails);
  } catch (err) {
    console.error("Erreur GET /api/emails:", err.message);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// POST → Ajouter un email
router.post("/", async (req, res) => {
  try {
    const { sender, subject, status } = req.body;
    const newEmail = new Email({ sender, subject, status });
    await newEmail.save();
    res.json(newEmail);
  } catch (err) {
    console.error("Erreur POST /api/emails:", err.message);
    res.status(400).json({ error: "Impossible d'ajouter l'email" });
  }
});

module.exports = router;
