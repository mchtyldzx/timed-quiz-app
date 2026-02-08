const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "quiz.db"), (err) => {
  if (err) {
    console.error("Error opening database:", err);
  } else {
    console.log("Connected to SQLite database");
    initDatabase();
  }
});

function initDatabase() {
  db.serialize(() => {
    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      is_admin INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Questions table
    db.run(`CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      option_a TEXT NOT NULL,
      option_b TEXT NOT NULL,
      option_c TEXT NOT NULL,
      option_d TEXT NOT NULL,
      correct_answer TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Scores table
    db.run(`CREATE TABLE IF NOT EXISTS scores (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      score INTEGER NOT NULL,
      total_questions INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )`);

    // Insert sample questions (Translated to English)
    const sampleQuestions = [
      {
        question:
          "Which keyword is NOT used to declare a variable in JavaScript?",
        a: "var",
        b: "let",
        c: "const",
        d: "define",
        correct: "d",
      },
      {
        question: "React is written in which programming language?",
        a: "Python",
        b: "JavaScript",
        c: "Java",
        d: "C++",
        correct: "b",
      },
      {
        question: "What does HTML stand for?",
        a: "Hyper Text Markup Language",
        b: "High Tech Modern Language",
        c: "Home Tool Markup Language",
        d: "Hyperlinks and Text Markup Language",
        correct: "a",
      },
      {
        question: "What is the primary purpose of CSS?",
        a: "Database management",
        b: "Styling web pages",
        c: "Server management",
        d: "Programming logic",
        correct: "b",
      },
      {
        question: "What is Node.js?",
        a: "A database",
        b: "An operating system",
        c: "A JavaScript runtime environment",
        d: "A web browser",
        correct: "c",
      },
      {
        question: "What does HTTP 404 status code mean?",
        a: "Server error",
        b: "Success",
        c: "Page not found",
        d: "Unauthorized access",
        correct: "c",
      },
      {
        question: "What is the HTTP GET method used for in a REST API?",
        a: "Deleting data",
        b: "Adding data",
        c: "Retrieving data",
        d: "Updating data",
        correct: "c",
      },
      {
        question: "What does JSON stand for?",
        a: "JavaScript Object Notation",
        b: "Java Standard Object Notation",
        c: "JavaScript Oriented Network",
        d: "Java Syntax Object Network",
        correct: "a",
      },
      {
        question: "Which git command records changes to the repository?",
        a: "git push",
        b: "git commit",
        c: "git pull",
        d: "git clone",
        correct: "b",
      },
      {
        question: "Which SQL command is used to query data?",
        a: "INSERT",
        b: "UPDATE",
        c: "SELECT",
        d: "DELETE",
        correct: "c",
      },
    ];

    db.get("SELECT COUNT(*) as count FROM questions", [], (err, row) => {
      if (!err && row.count === 0) {
        const stmt = db.prepare(
          `INSERT INTO questions (question, option_a, option_b, option_c, option_d, correct_answer) VALUES (?, ?, ?, ?, ?, ?)`,
        );

        sampleQuestions.forEach((q) => {
          stmt.run(q.question, q.a, q.b, q.c, q.d, q.correct);
        });

        stmt.finalize();
        console.log("Sample questions inserted");
      }
    });
  });
}

module.exports = db;
