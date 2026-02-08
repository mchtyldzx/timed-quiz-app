const express = require("express");
const db = require("../database");
const { authenticateToken } = require("../middleware/auth");

const router = express.Router();

// Get random questions for quiz
router.get("/questions", authenticateToken, (req, res) => {
  db.all(
    "SELECT id, question, option_a, option_b, option_c, option_d FROM questions ORDER BY RANDOM()",
    [],
    (err, questions) => {
      if (err) {
        return res.status(500).json({ error: "Could not load questions" });
      }
      res.json(questions);
    },
  );
});

// Submit quiz answers
router.post("/submit", authenticateToken, (req, res) => {
  const { answers } = req.body; // answers: { questionId: selectedAnswer }
  const userId = req.user.id;

  if (!answers || typeof answers !== "object") {
    return res.status(400).json({ error: "Invalid answer format" });
  }

  const questionIds = Object.keys(answers);

  if (questionIds.length === 0) {
    return res.status(400).json({ error: "No answers submitted" });
  }

  const placeholders = questionIds.map(() => "?").join(",");

  db.all(
    `SELECT id, correct_answer FROM questions WHERE id IN (${placeholders})`,
    questionIds,
    (err, questions) => {
      if (err) {
        return res.status(500).json({ error: "Could not verify answers" });
      }

      let correctCount = 0;
      questions.forEach((question) => {
        if (answers[question.id] === question.correct_answer) {
          correctCount++;
        }
      });

      // Save score
      db.run(
        "INSERT INTO scores (user_id, score, total_questions) VALUES (?, ?, ?)",
        [userId, correctCount, questions.length],
        function (err) {
          if (err) {
            return res.status(500).json({ error: "Could not save score" });
          }

          res.json({
            score: correctCount,
            total: questions.length,
            scoreId: this.lastID,
          });
        },
      );
    },
  );
});

module.exports = router;
