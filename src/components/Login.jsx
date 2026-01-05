import { useNavigate } from "react-router-dom";

function Login({ username, setUsername, login }) {
  const navigate = useNavigate();

  const handleLogin = async () => {
    await login();          // ✅ existing backend login logic
    navigate("/survey");   // 🔀 move to Survey page
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          🧠 Anonymous Student Login
        </h2>

        <input
          style={styles.input}
          placeholder="Enter nickname"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button style={styles.button} onClick={handleLogin}>
          Start Survey
        </button>

        <p style={styles.note}>
          Your identity remains completely anonymous
        </p>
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
    background: "linear-gradient(135deg, #eef2ff, #f9fafb)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  },
  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "14px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
    textAlign: "center"
  },
  title: {
    marginBottom: "20px",
    color: "#111827"
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    marginBottom: "16px",
    fontSize: "15px"
  },
  button: {
    width: "100%",
    background: "#4f46e5",
    color: "#ffffff",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    fontSize: "15px",
    cursor: "pointer"
  },
  note: {
    marginTop: "15px",
    fontSize: "13px",
    color: "#6b7280"
  }
};

export default Login;
