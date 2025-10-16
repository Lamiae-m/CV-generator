const CVRepository = require("../services/repositories/CVRepository");
const { CVSaveStrategyFactory } = require("../services/CVSaveStrategy");
const { generateThumbnail } = require("./thumbnailService");

exports.saveCV = async (req, res) => {
  try {
    const { modelId, cvData } = req.body;
    const userId = req.user.id;
    const thumbnail = await generateThumbnail(cvData);

    const strategy = CVSaveStrategyFactory.createStrategy({
      ...cvData,
      modelId,
      thumbnail
    });

    const savedCV = await strategy.save(userId);
    
    res.json({
      message: cvData._id ? "CV mis à jour" : "CV créé",
      cv: savedCV
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

exports.getUserCVs = async (req, res) => {
  try {
    const cvs = await CVRepository.findByUserId(req.user.id);
    res.json(cvs);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getCVById = async (req, res) => {
  try {
    const cv = await CVRepository.findById(req.params.id);
    if (!cv) return res.status(404).json({ message: "CV non trouvé" });
    res.json(cv);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};
exports.getCVsByModelId = async (req, res) => { // <-- Cette méthode manquait peut-être
  try {
    const { modelId } = req.params;
    const cvs = await CVRepository.findByModelId(req.user.id, modelId);
    res.json(cvs);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};