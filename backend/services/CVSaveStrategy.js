const CVRepository = require("./repositories/CVRepository");

class CVSaveStrategy {
  async save(userId) {
    throw new Error("Méthode 'save()' doit être implémentée");
  }
}

class CreateCVStrategy extends CVSaveStrategy {
  constructor(cvData) {
    super();
    this.cvData = cvData;
  }

  async save(userId) {
    return await CVRepository.create({
      ...this.cvData,
      userId
    });
  }
}

class UpdateCVStrategy extends CVSaveStrategy {
  constructor(cvData) {
    super();
    this.cvData = cvData;
  }

  async save(userId) {
    return await CVRepository.update(
      this.cvData._id,
      userId,
      this.cvData
    );
  }
}

class CVSaveStrategyFactory {
  static createStrategy(cvData) {
    return cvData._id 
      ? new UpdateCVStrategy(cvData)
      : new CreateCVStrategy(cvData);
  }
}

module.exports = { CVSaveStrategyFactory }; 