import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";

import Login from "./components/Login";
import Survey from "./components/Survey";
import Result from "./components/Result";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import AdminEmergency from "./components/AdminEmergency";

const API = "http://localhost:5000";

const questions = [
  "Little interest or pleasure in doing things",
  "Feeling down, depressed, or hopeless",
  "Trouble sleeping",
  "Feeling tired",
  "Poor appetite or overeating",
  "Feeling bad about yourself",
  "Trouble concentrating",
  "Moving or speaking slowly",
  "Thoughts of self-harm"
];

function App() {
  /* =========================
     STUDENT STATE
  ========================= */
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState(null);
  const [answers, setAnswers] = useState(Array(9).fill(0));
  const [score, setScore] = useState(null);

  /* =========================
     ADMIN STATE
  ========================= */
  const [isAdmin, setIsAdmin] = useState(false);

  /* =========================
     USER LOGIN
  ========================= */
  const login = async () => {
    const res = await axios.post(`${API}/login`, { username });
    setUserId(res.data.userId);
  };

  /* =========================
     SUBMIT SURVEY
  ========================= */
  const submitSurvey = async () => {
    const res = await axios.post(`${API}/survey`, {
      user_id: userId,
      answers
    });
    setScore(res.data.score);
  };

  return (
    <Routes>
      {/* =========================
         DEFAULT
      ========================= */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* =========================
         STUDENT FLOW
      ========================= */}
      <Route
        path="/login"
        element={
          <Login
            username={username}
            setUsername={setUsername}
            login={login}
          />
        }
      />

      <Route
        path="/survey"
        element={
          userId ? (
            <Survey
              questions={questions}
              answers={answers}
              setAnswers={setAnswers}
              submitSurvey={submitSurvey}
            />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/result"
        element={
          score !== null ? <Result score={score} /> : <Navigate to="/survey" />
        }
      />

      {/* =========================
         ADMIN FLOW
      ========================= */}
      <Route
        path="/admin/login"
        element={<AdminLogin setIsAdmin={setIsAdmin} />}
      />

      <Route
        path="/admin/dashboard"
        element={
          isAdmin ? <AdminDashboard /> : <Navigate to="/admin/login" />
        }
      />

      <Route
        path="/admin/emergency"
        element={
          isAdmin ? <AdminEmergency /> : <Navigate to="/admin/login" />
        }
      />

      {/* =========================
         FALLBACK
      ========================= */}
      <Route path="*" element={<h2>404 – Page Not Found</h2>} />
    </Routes>
  );
}

export default App;
