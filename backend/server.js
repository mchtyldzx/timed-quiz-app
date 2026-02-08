require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const quizRoutes = require("./routes/quiz");
const adminRoutes = require("./routes/admin");
const scoreboardRoutes = require("./routes/scoreboard");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/scoreboard", scoreboardRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Quiz API is running" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
