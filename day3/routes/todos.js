const express = require("express");
const fs = require("fs/promises");
const path = require("path");
const filePath =  path.join(__dirname,"../todos.json");
const router = express.Router();
const validateTodo = require("../middleware/validatetodo")

// Get all
router.get("/", async(req,res) => {
    try {
        const data = await fs.readFile(filePath,"utf-8");
        const todos = JSON.parse(data);
        if(!todos) res.status(404).send({error:"not found"})
         res.json({items:todos,total:todos.length});

    } catch (error) {
        res.status(404).send({error:"not found"})
    }
})

// GET One by ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fs.readFile(filePath, "utf-8");
    const todos = JSON.parse(data);

    const todo = todos.find(todo => todo.id.toString() === id.toString());

    if (!todo) {
      return res.status(404).json({ error: "Todo not found" });
    }

    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

// DELETE One by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fs.readFile(filePath, "utf-8");
    const todos = JSON.parse(data);

    const index = todos.findIndex(todo => todo.id.toString() === id.toString());
    if (index === -1) {
      return res.status(404).json({ error: "Todo not found" });
    }

    const deleted = todos.splice(index, 1)[0];
    await fs.writeFile(filePath, JSON.stringify(todos, null, 2));

    res.status(204).send(); 
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});










module.exports = router;