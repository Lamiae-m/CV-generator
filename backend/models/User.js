const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  nom: String,
  prenom: String,
  email: { type: String, required: true, unique: true },
  motDePasse: { type: String, required: true }
});

module.exports = mongoose.model("User", userSchema);