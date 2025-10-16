const UserRepository = require("../services/repositories/UserRepository");

exports.register = async (req, res) => {
  try {
    const { nom, prenom, email, motDePasse } = req.body;
    
    if (!nom || !prenom || !email || !motDePasse) {
      return res.status(400).json({ message: "Tous les champs sont obligatoires" });
    }

    const user = await UserRepository.create({ nom, prenom, email, motDePasse });
    const token = await UserRepository.generateToken(user._id);

    res.status(201).json({
      message: "Inscription réussie",
      token,
      user: { id: user._id, nom, prenom, email }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;
    const user = await UserRepository.findByEmail(email);
    
    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    const isMatch = await UserRepository.comparePasswords(motDePasse, user.motDePasse);
    if (!isMatch) {
      return res.status(401).json({ message: "Mot de passe incorrect" });
    }

    const token = await UserRepository.generateToken(user._id);
    res.json({ 
      token, 
      user: { id: user._id, nom: user.nom, prenom: user.prenom, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};  