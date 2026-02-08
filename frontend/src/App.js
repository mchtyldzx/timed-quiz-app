import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Register from "./components/Register";
import Quiz from "./components/Quiz";
import Scoreboard from "./components/Scoreboard";
import AdminPanel from "./components/AdminPanel";

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (token, user) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setToken(token);
    setUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        <Navbar user={user} onLogout={handleLogout} />
        <div className="container">
          <Routes>
            <Route
              path="/login"
              element={
                !user ? (
                  <Login onLogin={handleLogin} />
                ) : (
                  <Navigate to="/quiz" />
                )
              }
            />
            <Route
              path="/register"
              element={
                !user ? (
                  <Register onLogin={handleLogin} />
                ) : (
                  <Navigate to="/quiz" />
                )
              }
            />
            <Route
              path="/quiz"
              element={
                user ? (
                  <Quiz token={token} user={user} />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route path="/scoreboard" element={<Scoreboard />} />
            <Route
              path="/admin"
              element={
                user && user.is_admin ? (
                  <AdminPanel token={token} />
                ) : (
                  <Navigate to="/quiz" />
                )
              }
            />
            <Route
              path="/"
              element={<Navigate to={user ? "/quiz" : "/login"} />}
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
