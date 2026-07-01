const todoDB = require("./todoDB");
const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema({
  text: { type: String, required: true },
  completed: { type: Boolean, default: false }
});

// use todo database connection
module.exports = todoDB.model("Todoes", TodoSchema);

