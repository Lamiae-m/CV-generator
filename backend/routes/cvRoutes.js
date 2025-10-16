const express = require("express");
const router = express.Router();
const cvController = require("../controllers/cvController");
const authMiddleware = require("../middleware/authMiddleware");

// Utilisez les méthodes du contrôleur directement
router.post("/save", authMiddleware, cvController.saveCV);
router.get("/", authMiddleware, cvController.getUserCVs);
router.get("/:id", authMiddleware, cvController.getCVById);
router.get("/model/:modelId/cvs", authMiddleware, cvController.getCVsByModelId); // <-- Corrigez cette ligne

module.exports = router; 