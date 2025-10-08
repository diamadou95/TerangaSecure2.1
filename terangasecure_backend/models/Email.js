// models/Email.js
const mongoose = require("mongoose");

const EmailSchema = new mongoose.Schema({
  sender: { type: String, required: true },       // expéditeur
  subject: { type: String, required: true },      // objet
  status: { type: String, enum: ["safe", "blocked"], default: "safe" },
  receivedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Email", EmailSchema);
xports = mongoose.model("Email", EmailSchema);
