const express = require("express");
const db = require("../database");
const { authenticateToken, isAdmin } = require("../middleware/auth");

const router = express.Router();

// Get all questions
router.get("/questions", authenticateToken, isAdmin, (req, res) => {
  db.all(
    "SELECT * FROM questions ORDER BY created_at DESC",
    [],
    (err, questions) => {
      if (err) {
        return res.status(500).json({ error: "Could not load questions" });
      }
      res.json(questions);
    },
  );
});

// Add question
router.post("/questions", authenticateToken, isAdmin, (req, res) => {
  const { question, option_a, option_b, option_c, option_d, correct_answer } =
    req.body;

  if (
    !question ||
    !option_a ||
    !option_b ||
    !option_c ||
    !option_d ||
    !correct_answer
  ) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (!["a", "b", "c", "d"].includes(correct_answer)) {
    return res
      .status(400)
      .json({ error: "Correct answer must be a, b, c, or d" });
  }

  db.run(
    "INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer) VALUES (?, ?, ?, ?, ?, ?)",
    [question, option_a, option_b, option_c, option_d, correct_answer],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Could not add question" });
      }

      res.json({
        id: this.lastID,
        question,
        option_a,
        option_b,
        option_c,
        option_d,
        correct_answer,
      });
    },
  );
});

// Update question
router.put("/questions/:id", authenticateToken, isAdmin, (req, res) => {
  const { id } = req.params;
  const { question, option_a, option_b, option_c, option_d, correct_answer } =
    req.body;

  if (
    !question ||
    !option_a ||
    !option_b ||
    !option_c ||
    !option_d ||
    !correct_answer
  ) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (!["a", "b", "c", "d"].includes(correct_answer)) {
    return res
      .status(400)
      .json({ error: "Correct answer must be a, b, c, or d" });
  }

  db.run(
    "UPDATE questions SET question = ?, option_a = ?, option_b = ?, option_c = ?, option_d = ?, correct_answer = ? WHERE id = ?",
    [question, option_a, option_b, option_c, option_d, correct_answer, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Could not update question" });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: "Question not found" });
      }

      res.json({ message: "Question updated" });
    },
  );
});

// Delete question
router.delete("/questions/:id", authenticateToken, isAdmin, (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM questions WHERE id = ?", [id], function (err) {
    if (err) {
      return res.status(500).json({ error: "Could not delete question" });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: "Question not found" });
    }

    res.json({ message: "Question deleted" });
  });
});

module.exports = router;
