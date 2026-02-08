import React from "react";
import { Link } from "react-router-dom";

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">🎯 Quiz App</div>
      <div className="navbar-menu">
        {user ? (
          <>
            <Link to="/quiz" className="navbar-link">
              Quiz
            </Link>
            <Link to="/scoreboard" className="navbar-link">
              Scoreboard
            </Link>
            {user.is_admin === 1 && (
              <Link to="/admin" className="navbar-link">
                Admin Panel
              </Link>
            )}
            <span className="navbar-link">Hello, {user.name}</span>
            <button
              onClick={onLogout}
              className="btn btn-secondary"
              style={{ padding: "8px 16px" }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar-link">
              Login
            </Link>
            <Link to="/register" className="navbar-link">
              Register
            </Link>
            <Link to="/scoreboard" className="navbar-link">
              Scoreboard
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
