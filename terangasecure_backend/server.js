// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// ======================
// Middlewares
// ======================
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173"], // frontend Vite
    credentials: true,
  })
);

// ======================
// Connexion MongoDB Atlas
// ======================
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "terangasecure", // nom de la base
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("🗄️ MongoDB Atlas connecté ✅"))
  .catch((err) => console.error("❌ Erreur MongoDB:", err.message));

// ======================
// Routes de test
// ======================
app.get("/", (req, res) => {
  res.send("🚀 API TerangaSecure fonctionne avec MongoDB Atlas !");
});

// ======================
// Routes Emails
// ======================
const emailRoutes = require("./routes/emailRoutes");
app.use("/api/emails", emailRoutes);

// ======================
// Gestion des erreurs 404
// ======================
app.use((req, res, next) => {
  res.status(404).json({ error: "Route non trouvée" });
});

// ======================
// Lancement du serveur
// ======================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
