import React, { useState, useEffect } from "react";
import axios from "axios";

function Scoreboard() {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadScores();
  }, []);

  const loadScores = async () => {
    try {
      const response = await axios.get("/api/scoreboard");
      setScores(response.data);
      setLoading(false);
    } catch (err) {
      setError("Could not load scoreboard");
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getMedalEmoji = (index) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return `${index + 1}.`;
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
        <button onClick={loadScores} className="btn btn-primary">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "30px auto" }}>
      <div className="card">
        <h2
          style={{
            textAlign: "center",
            color: "#667eea",
            marginBottom: "30px",
            fontSize: "32px",
          }}
        >
          🏆 Scoreboard
        </h2>

        {scores.length === 0 ? (
          <p
            style={{ textAlign: "center", color: "#718096", fontSize: "18px" }}
          >
            No scores recorded yet.
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "16px",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "#f7fafc",
                    borderBottom: "2px solid #e2e8f0",
                  }}
                >
                  <th
                    style={{
                      padding: "15px",
                      textAlign: "left",
                      color: "#2d3748",
                    }}
                  >
                    Rank
                  </th>
                  <th
                    style={{
                      padding: "15px",
                      textAlign: "left",
                      color: "#2d3748",
                    }}
                  >
                    Name
                  </th>
                  <th
                    style={{
                      padding: "15px",
                      textAlign: "center",
                      color: "#2d3748",
                    }}
                  >
                    Score
                  </th>
                  <th
                    style={{
                      padding: "15px",
                      textAlign: "left",
                      color: "#2d3748",
                    }}
                  >
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {scores.map((score, index) => (
                  <tr
                    key={index}
                    style={{
                      borderBottom: "1px solid #e2e8f0",
                      background: index < 3 ? "#fefcbf" : "white",
                    }}
                  >
                    <td
                      style={{
                        padding: "15px",
                        fontWeight: "bold",
                        fontSize: index < 3 ? "20px" : "16px",
                      }}
                    >
                      {getMedalEmoji(index)}
                    </td>
                    <td style={{ padding: "15px", color: "#2d3748" }}>
                      <div style={{ fontWeight: "600" }}>{score.name}</div>
                      <div style={{ fontSize: "14px", color: "#718096" }}>
                        {score.email}
                      </div>
                    </td>
                    <td
                      style={{
                        padding: "15px",
                        textAlign: "center",
                        fontWeight: "bold",
                        color: "#667eea",
                        fontSize: "18px",
                      }}
                    >
                      {score.score} / {score.total_questions}
                    </td>
                    <td
                      style={{
                        padding: "15px",
                        color: "#718096",
                        fontSize: "14px",
                      }}
                    >
                      {formatDate(score.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            background: "#f7fafc",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <p style={{ color: "#4a5568", marginBottom: "15px" }}>
            Total {scores.length} score records
          </p>
          <button onClick={loadScores} className="btn btn-primary">
            🔄 Refresh
          </button>
        </div>
      </div>
    </div>
  );
}

export default Scoreboard;
