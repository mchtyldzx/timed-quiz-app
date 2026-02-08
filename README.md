# 🎯 Quiz Application

Timed Quiz App is a online quiz and scoreboard application built with modern web technologies. It uses React for the frontend and Node.js/Express for the backend, with SQLite as a lightweight database solution. Users compete against a 60-second timer, receive automatic scores, and rank on a global leaderboard. The application features JWT-based authentication, role-based access control, a responsive React interface, and a secure admin dashboard for managing quiz content through a clean REST API.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/frontend-React_18-61DAFB.svg)
![Node.js](https://img.shields.io/badge/backend-Node.js-339933.svg)
![SQLite](https://img.shields.io/badge/database-SQLite-003B57.svg)

## ✨ Features

### 👤 For Users

- **Registration & Login:** Secure authentication using JWT.
- **Timed Quiz:** Exciting standardized testing with a 60-second countdown timer.
- **Instant Feedback:** Track progress as you answer questions.
- **Automatic Scoring:** Scores are calculated automatically when time runs out or the test is finished.
- **Scoreboard:** Global ranking and medal system (🥇, 🥈, 🥉).

### 👨‍💼 Admin Panel

- **Question Management:** Admin panel allows adding, updating, and deleting quiz questions effortlessly (CRUD).
- **Content Control:** View and manage the entire question pool.
- **Secure Access:** Restricted to authorized admin accounts only.

##  Technologies

### Backend

- **Node.js & Express:** Fast and flexible REST API.
- **SQLite:** No-configuration, file-based database.
- **JWT (JSON Web Token):** Secure session management.
- **Bcrypt.js:** Password hashing for security.

### Frontend

- **React 18:** Modern component-based UI.
- **React Router v6:** Client-side routing.
- **Axios:** HTTP client for API requests.
- **CSS3:** Custom responsive styling.
