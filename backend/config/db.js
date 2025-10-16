const mongoose = require("mongoose");

let instance = null;

class Database {
  constructor() {
    if (!instance) {
      instance = this;
      this._connect();
    }
    return instance;
  }

  _connect() {
    mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log("MongoDB connecté"))
    .catch(err => console.error("Erreur MongoDB", err));
  }
}

module.exports = new Database();