const express = require("express");
const Todo = require("../MongoDb/todoModel");
const router = express.Router();

// CREATE TODO
router.post("/", async (req, res) => {
  try {
    const todo = await Todo.create({ text: req.body.text });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL TODOS
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos); // MUST return array
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE TODO
router.put("/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE TODO
router.delete("/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

