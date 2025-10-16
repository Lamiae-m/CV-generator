exports.generateThumbnail = async (cvData) => {
  try {
    // Priorité 1 : Utilise la miniature existante
    if (cvData.thumbnail && !cvData.thumbnail.includes('via.placeholder')) {
      return cvData.thumbnail;
    }
    
    // Priorité 2 : Utilise la photo de profil si elle existe
    if (cvData.personal?.photo) {
      return cvData.personal.photo;
    }

    // Priorité 3 : Génère une miniature textuelle
    const nomComplet = `${cvData.personal?.nom || 'Nom'} ${cvData.personal?.prenom || 'Prénom'}`;
    const titre = cvData.experiences[0]?.poste || 'CV Professionnel';
    
    return `https://via.placeholder.com/300x400/ffffff/333333?text=${encodeURIComponent(
      `${nomComplet}\\n${titre}`
    )}`;
  } catch (error) {
    return 'https://via.placeholder.com/300x400.png?text=CV';
  }
};