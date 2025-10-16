const CV = require("../../models/CV");

class CVRepository {
  // Créer un nouveau CV
  async create(cvData) {
    const cv = new CV({
    ...cvData,
    thumbnail: cvData.thumbnail || cvData.personal.photo // Garantit une miniature
  });
    return await cv.save();
  }

  // Mettre à jour un CV
  async update(cvId, userId, updateData) {
    return await CV.findOneAndUpdate(
      { _id: cvId, userId },
      { ...updateData, updatedAt: new Date() },
      { new: true }
    ).lean();
  }

  // Trouver tous les CVs d'un utilisateur
  async findByUserId(userId) {
    return await CV.find({ userId }).sort({ updatedAt: -1 }).lean();
  }

  // Trouver un CV par son ID
  async findById(cvId) {
    return await CV.findById(cvId).lean();
  }

  // Trouver les CVs par modèle
  async findByModelId(userId, modelId) {
    return await CV.find({ userId, modelId }).sort({ updatedAt: -1 }).lean();
  }

  // Supprimer un CV
  async delete(cvId, userId) {
    return await CV.findOneAndDelete({ _id: cvId, userId });
  }
}

// Exportez une instance unique (Singleton)
module.exports = new CVRepository();