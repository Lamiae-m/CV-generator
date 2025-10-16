const mongoose = require("mongoose");

const cvSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  modelId: { type: String, required: true },
  personal: {
    nom: String,
    prenom: String,
    email: String,
    telephone: String,
    profil: String,
    photo: String
  },
  thumbnail: String,
  formations: [{
    institution: String,
    diplome: String,
    start: String,
    end: String
  }],
  experiences: [{
    poste: String,
    entreprise: String,
    start: String,
    end: String,
    desc: String
  }],
  centres: [{
    interet: String
  }],
  langues: [{
    langue: String,
    niveau: String
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {  // Schema options go here
  toObject: {
    transform: function(doc, ret) {
      delete ret.__v;
    }
  },
  toJSON: {
    transform: function(doc, ret) {
      delete ret.__v;
    }
  }
});

module.exports = mongoose.model("CV", cvSchema); 