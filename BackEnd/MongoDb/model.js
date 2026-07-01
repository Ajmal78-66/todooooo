const mongoose = require("mongoose");

const LoginSchema = new mongoose.Schema({
  UserName: String,
  Password: String
});

const LoginModel = mongoose.model("login", LoginSchema);

module.exports = LoginModel;


