import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Quiz({ token, user }) {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadQuestions();
  }, []);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (isActive && timeLeft === 0) {
      handleSubmit();
    }
  }, [isActive, timeLeft]);

  const loadQuestions = async () => {
    try {
      const response = await axios.get("/api/quiz/questions", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setQuestions(response.data);
      setLoading(false);
    } catch (err) {
      setError("Could not load questions");
      setLoading(false);
    }
  };

  const startQuiz = () => {
    setIsActive(true);
    setTimeLeft(60);
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  const handleAnswer = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });

    // Automatically skip to next question
    if (currentQuestionIndex < questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      }, 200);
    }
  };

  const handleSubmit = async () => {
    setIsActive(false);
    setIsFinished(true);

    try {
      const response = await axios.post(
        "/api/quiz/submit",
        { answers },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setResult(response.data);
    } catch (err) {
      setError("Error saving results");
    }
  };

  const resetQuiz = () => {
    setIsFinished(false);
    setResult(null);
    setAnswers({});
    setCurrentQuestionIndex(0);
    loadQuestions();
  };

  if (loading) {
    return (
      <div className="card" style={{ textAlign: "center" }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <div className="error">{error}</div>
        <button onClick={loadQuestions} className="btn btn-primary">
          Try Again
        </button>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="card">
        <h2>No questions added yet</h2>
        <p>Please try again later.</p>
      </div>
    );
  }

  if (isFinished && result) {
    return (
      <div style={{ maxWidth: "600px", margin: "50px auto" }}>
        <div className="card" style={{ textAlign: "center" }}>
          <h2 style={{ color: "#667eea", marginBottom: "20px" }}>
            🎉 Quiz Finished!
          </h2>
          <div
            style={{
              fontSize: "48px",
              fontWeight: "bold",
              color: "#2d3748",
              margin: "30px 0",
            }}
          >
            {result.score} / {result.total}
          </div>
          <p
            style={{ fontSize: "20px", color: "#718096", marginBottom: "30px" }}
          >
            Correct Answers
          </p>
          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button onClick={resetQuiz} className="btn btn-primary">
              Restart
            </button>
            <button
              onClick={() => navigate("/scoreboard")}
              className="btn btn-success"
            >
              Go to Scoreboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isActive) {
    return (
      <div style={{ maxWidth: "600px", margin: "50px auto" }}>
        <div className="card" style={{ textAlign: "center" }}>
          <h2 style={{ color: "#667eea", marginBottom: "20px" }}>
            Welcome to the Quiz!
          </h2>
          <p
            style={{ fontSize: "18px", color: "#718096", marginBottom: "30px" }}
          >
            {questions.length} questions ready. You will have 60 seconds once
            you start. Try to answer as many as possible!
          </p>
          <div
            style={{
              background: "#f7fafc",
              padding: "20px",
              borderRadius: "8px",
              marginBottom: "30px",
            }}
          >
            <h3 style={{ color: "#2d3748", marginBottom: "15px" }}>Rules:</h3>
            <ul
              style={{ textAlign: "left", color: "#4a5568", lineHeight: "1.8" }}
            >
              <li>Total time: 60 seconds</li>
              <li>Total {questions.length} questions</li>
              <li>4 options per question</li>
              <li>Automatically skips to next question after answering</li>
              <li>Quiz finishes automatically when time is up</li>
            </ul>
          </div>
          <button
            onClick={startQuiz}
            className="btn btn-primary"
            style={{ fontSize: "20px", padding: "15px 40px" }}
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto" }}>
      <div className="card">
        {/* Timer */}
        <div
          style={{
            background: timeLeft <= 10 ? "#fed7d7" : "#e6fffa",
            padding: "15px",
            borderRadius: "8px",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "36px",
              fontWeight: "bold",
              color: timeLeft <= 10 ? "#c53030" : "#234e52",
            }}
          >
            ⏱️ {timeLeft}s
          </div>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: "20px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
              color: "#718096",
              fontWeight: "600",
            }}
          >
            <span>
              Question {currentQuestionIndex + 1} / {questions.length}
            </span>
            <span>{Object.keys(answers).length} answered</span>
          </div>
          <div
            style={{
              height: "8px",
              background: "#e2e8f0",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                background: "#667eea",
                width: `${progress}%`,
                transition: "width 0.3s ease",
              }}
            />
          </div>
        </div>

        {/* Question */}
        <div style={{ marginBottom: "30px" }}>
          <h3
            style={{
              fontSize: "22px",
              color: "#2d3748",
              marginBottom: "25px",
              lineHeight: "1.5",
            }}
          >
            {currentQuestion.question}
          </h3>

          <div style={{ display: "grid", gap: "15px" }}>
            {["a", "b", "c", "d"].map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(currentQuestion.id, option)}
                className={`btn ${answers[currentQuestion.id] === option ? "btn-success" : "btn-primary"}`}
                style={{
                  textAlign: "left",
                  padding: "15px 20px",
                  fontSize: "16px",
                }}
              >
                <strong>{option.toUpperCase()})</strong>{" "}
                {currentQuestion[`option_${option}`]}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() =>
              setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))
            }
            disabled={currentQuestionIndex === 0}
            className="btn btn-secondary"
          >
            ← Previous
          </button>

          {currentQuestionIndex < questions.length - 1 ? (
            <button
              onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
              className="btn btn-secondary"
            >
              Next →
            </button>
          ) : (
            <button onClick={handleSubmit} className="btn btn-success">
              Finish and Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Quiz;
