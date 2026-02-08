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

##  Installation & Setup

Follow these steps to run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher) must be installed.

### Step 1: Clone the Repository

```bash
git clone https://github.com/mchtyldzx/timed-quiz-app.git
cd timed-quiz-app
```

### Step 2: Backend Setup

```bash
cd backend
npm install
npm start
```

_The backend will run on `http://localhost:5000`._

### Step 3: Frontend Setup (In a new terminal)

```bash
cd frontend
npm install
npm start
```

_The frontend will open at `http://localhost:3000`._

> **Note:** The database (`quiz.db`) and sample questions are created automatically when you run the backend for the first time.

## 🔑 Creating an Admin Account

To access the admin panel, you need an admin account.

**Method 1: Using the Script**

```bash
cd backend
node create-admin.js
```

_This creates user `admin@quiz.com` with password `admin123`._

**Method 2: Manual SQL Update**
To promote an existing user to admin:

```sql
UPDATE users SET is_admin = 1 WHERE email = 'user@email.com';
```

##  Project Structure

```
timed-quiz-app/
├── backend/                # Server-side code
│   ├── middleware/         # Auth verification, etc.
│   ├── routes/             # API routes (auth, quiz, admin)
│   ├── server.js           # Main entry point
│   ├── database.js         # SQLite connection & setup
│   └── quiz.db             # Database file (generated)
│
├── frontend/               # Client-side code
│   ├── public/             # Static assets
│   └── src/
│       ├── components/     # React components
│       ├── App.js          # Main app component
│       └── index.css       # Global styles
└── 
```

## 🔌 API Documentation

The backend provides the following endpoints:

| Method   | Endpoint                   | Description                   |
| -------- | -------------------------- | ----------------------------- |
| `POST`   | `/api/auth/register`       | Register new user             |
| `POST`   | `/api/auth/login`          | User login                    |
| `GET`    | `/api/quiz/questions`      | Get questions (Auth required) |
| `POST`   | `/api/quiz/submit`         | Submit answers & score        |
| `GET`    | `/api/scoreboard`          | Get global scoreboard         |
| `GET`    | `/api/admin/questions`     | List all questions (Admin)    |
| `POST`   | `/api/admin/questions`     | Add new question (Admin)      |
| `PUT`    | `/api/admin/questions/:id` | Edit question (Admin)         |
| `DELETE` | `/api/admin/questions/:id` | Delete question (Admin)       |
