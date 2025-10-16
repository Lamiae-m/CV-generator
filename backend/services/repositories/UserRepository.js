const User = require("../../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

class UserRepository {
  // Trouver un utilisateur par email
  async findByEmail(email) {
    return await User.findOne({ email });
  }

  // Créer un nouvel utilisateur
  async create(userData) {
    const hashedPassword = await bcrypt.hash(userData.motDePasse, 10);
    const user = new User({
      ...userData,
      motDePasse: hashedPassword
    });
    return await user.save();
  }

  // Générer un JWT token
  async generateToken(userId) {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1d" });
  }

  // Comparer les mots de passe
  async comparePasswords(inputPassword, hashedPassword) {
    return await bcrypt.compare(inputPassword, hashedPassword);
  }
}

// Exportez une instance unique (Singleton)
module.exports = new UserRepository();