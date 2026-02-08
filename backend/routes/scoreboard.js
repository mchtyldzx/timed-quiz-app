const express = require("express");
const db = require("../database");

const router = express.Router();

// Get top scores
router.get("/", (req, res) => {
  db.all(
    `SELECT 
      s.score, 
      s.total_questions, 
      s.created_at,
      u.name,
      u.email
    FROM scores s
    JOIN users u ON s.user_id = u.id
    ORDER BY s.score DESC, s.created_at ASC
    LIMIT 100`,
    [],
    (err, scores) => {
      if (err) {
        return res.status(500).json({ error: "Could not load scoreboard" });
      }

      res.json(scores);
    },
  );
});

// Get user's personal scores
router.get("/user/:userId", (req, res) => {
  const { userId } = req.params;

  db.all(
    `SELECT 
      score, 
      total_questions, 
      created_at
    FROM scores
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT 20`,
    [userId],
    (err, scores) => {
      if (err) {
        return res.status(500).json({ error: "Could not load scores" });
      }

      res.json(scores);
    },
  );
});

module.exports = router;
