import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

function AdminLogin({ setIsAdmin }) {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const loginAdmin = async () => {
    try {
      const res = await axios.post(`${API}/admin/login`, {
        username,
        password
      });

      if (res.data.role === "admin") {
        setIsAdmin(true);
        navigate("/admin/dashboard");
      }
    } catch (err) {
      setError("Invalid admin credentials");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>🛠 Admin Secure Login</h2>

        <p style={styles.subtitle}>
          Authorized personnel only
        </p>

        <input
          style={styles.input}
          placeholder="Admin Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={loginAdmin}>
          Login to Dashboard
        </button>

        {error && <p style={styles.error}>{error}</p>}
      </div>
    </div>
  );
}

/* =========================
   INLINE STYLES
========================= */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    padding: "20px"
  },
  card: {
    width: "100%",
    maxWidth: "420px",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
    textAlign: "center"
  },
  title: {
    marginBottom: "6px",
    color: "#0f172a",
    fontSize: "22px"
  },
  subtitle: {
    marginBottom: "20px",
    fontSize: "13px",
    color: "#64748b"
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "14px",
    borderRadius: "8px",
    border: "1px solid #cbd5f5",
    fontSize: "14px",
    outline: "none"
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(135deg, #2563eb, #1e40af)",
    color: "white",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "6px"
  },
  error: {
    marginTop: "12px",
    fontSize: "13px",
    color: "#dc2626",
    fontWeight: "bold"
  }
};

export default AdminLogin;
