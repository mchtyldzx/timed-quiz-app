import React, { useState, useEffect } from "react";
import axios from "axios";

function AdminPanel({ token }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formData, setFormData] = useState({
    question: "",
    option_a: "",
    option_b: "",
    option_c: "",
    option_d: "",
    correct_answer: "a",
  });

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const response = await axios.get("/api/admin/questions", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setQuestions(response.data);
      setLoading(false);
    } catch (err) {
      setError("Could not load questions");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      if (editingQuestion) {
        await axios.put(
          `/api/admin/questions/${editingQuestion.id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        setSuccess("Question updated");
      } else {
        await axios.post("/api/admin/questions", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSuccess("Question added");
      }

      resetForm();
      loadQuestions();
    } catch (err) {
      setError(err.response?.data?.error || "Operation failed");
    }
  };

  const handleEdit = (question) => {
    setEditingQuestion(question);
    setFormData({
      question: question.question,
      option_a: question.option_a,
      option_b: question.option_b,
      option_c: question.option_c,
      option_d: question.option_d,
      correct_answer: question.correct_answer,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this question?")) {
      return;
    }

    try {
      await axios.delete(`/api/admin/questions/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuccess("Question deleted");
      loadQuestions();
    } catch (err) {
      setError("Could not delete question");
    }
  };

  const resetForm = () => {
    setFormData({
      question: "",
      option_a: "",
      option_b: "",
      option_c: "",
      option_d: "",
      correct_answer: "a",
    });
    setEditingQuestion(null);
    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="card" style={{ textAlign: "center" }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1000px", margin: "30px auto" }}>
      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
            flexWrap: "wrap",
            gap: "15px",
          }}
        >
          <h2 style={{ color: "#667eea", margin: 0 }}>⚙️ Admin Panel</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? "Cancel" : "+ Add New Question"}
          </button>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        {showForm && (
          <div
            style={{
              background: "#f7fafc",
              padding: "25px",
              borderRadius: "8px",
              marginBottom: "30px",
            }}
          >
            <h3 style={{ marginBottom: "20px", color: "#2d3748" }}>
              {editingQuestion ? "Edit Question" : "New Question"}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Question</label>
                <textarea
                  value={formData.question}
                  onChange={(e) =>
                    setFormData({ ...formData, question: e.target.value })
                  }
                  required
                  rows="3"
                  placeholder="Type the question..."
                />
              </div>

              <div className="form-group">
                <label>Option A</label>
                <input
                  type="text"
                  value={formData.option_a}
                  onChange={(e) =>
                    setFormData({ ...formData, option_a: e.target.value })
                  }
                  required
                  placeholder="Option A"
                />
              </div>

              <div className="form-group">
                <label>Option B</label>
                <input
                  type="text"
                  value={formData.option_b}
                  onChange={(e) =>
                    setFormData({ ...formData, option_b: e.target.value })
                  }
                  required
                  placeholder="Option B"
                />
              </div>

              <div className="form-group">
                <label>Option C</label>
                <input
                  type="text"
                  value={formData.option_c}
                  onChange={(e) =>
                    setFormData({ ...formData, option_c: e.target.value })
                  }
                  required
                  placeholder="Option C"
                />
              </div>

              <div className="form-group">
                <label>Option D</label>
                <input
                  type="text"
                  value={formData.option_d}
                  onChange={(e) =>
                    setFormData({ ...formData, option_d: e.target.value })
                  }
                  required
                  placeholder="Option D"
                />
              </div>

              <div className="form-group">
                <label>Correct Answer</label>
                <select
                  value={formData.correct_answer}
                  onChange={(e) =>
                    setFormData({ ...formData, correct_answer: e.target.value })
                  }
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "2px solid #e2e8f0",
                    borderRadius: "8px",
                    fontSize: "16px",
                  }}
                >
                  <option value="a">A</option>
                  <option value="b">B</option>
                  <option value="c">C</option>
                  <option value="d">D</option>
                </select>
              </div>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button type="submit" className="btn btn-success">
                  {editingQuestion ? "Update" : "Add"}
                </button>
                {editingQuestion && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        <h3 style={{ marginBottom: "20px", color: "#2d3748" }}>
          All Questions ({questions.length})
        </h3>

        {questions.length === 0 ? (
          <p style={{ textAlign: "center", color: "#718096", padding: "20px" }}>
            No questions added yet.
          </p>
        ) : (
          <div style={{ display: "grid", gap: "15px" }}>
            {questions.map((q, index) => (
              <div
                key={q.id}
                style={{
                  border: "2px solid #e2e8f0",
                  padding: "20px",
                  borderRadius: "8px",
                  background: "white",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "15px",
                    alignItems: "flex-start",
                    gap: "15px",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <h4 style={{ color: "#2d3748", marginBottom: "10px" }}>
                      {index + 1}. {q.question}
                    </h4>
                    <div
                      style={{
                        fontSize: "14px",
                        color: "#4a5568",
                        marginTop: "10px",
                      }}
                    >
                      <div>
                        <strong>A)</strong> {q.option_a}
                      </div>
                      <div>
                        <strong>B)</strong> {q.option_b}
                      </div>
                      <div>
                        <strong>C)</strong> {q.option_c}
                      </div>
                      <div>
                        <strong>D)</strong> {q.option_d}
                      </div>
                      <div
                        style={{
                          marginTop: "10px",
                          color: "#48bb78",
                          fontWeight: "600",
                        }}
                      >
                        ✓ Correct Answer: {q.correct_answer.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "10px", flexShrink: 0 }}>
                    <button
                      onClick={() => handleEdit(q)}
                      className="btn btn-primary"
                      style={{ padding: "8px 16px", fontSize: "14px" }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(q.id)}
                      className="btn btn-danger"
                      style={{ padding: "8px 16px", fontSize: "14px" }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
