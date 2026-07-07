const mongoose = require("mongoose");

const LoginSchema = new mongoose.Schema({
  UserName: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  Password: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("login", LoginSchema);
