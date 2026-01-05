import { useNavigate } from "react-router-dom";

function Survey({ questions, answers, setAnswers, submitSurvey }) {
  const navigate = useNavigate();

  const handleSubmit = async () => {
    await submitSurvey();      // ✅ existing backend submit logic
    navigate("/result");       // 🔀 move to Result page
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          🧠 PHQ-9 Mental Health Survey
        </h2>

        <p style={styles.subtitle}>
          Please answer honestly based on how you felt in the last 2 weeks
        </p>

        {questions.map((q, i) => (
          <div key={i} style={styles.questionBox}>
            <p style={styles.question}>
              {i + 1}. {q}
            </p>

            <select
              style={styles.select}
              value={answers[i]}
              onChange={(e) => {
                const temp = [...answers];
                temp[i] = Number(e.target.value);
                setAnswers(temp);
              }}
            >
              <option value="0">Not at all (0)</option>
              <option value="1">Several days (1)</option>
              <option value="2">More than half the days (2)</option>
              <option value="3">Nearly every day (3)</option>
            </select>
          </div>
        ))}

        <button style={styles.button} onClick={handleSubmit}>
          Submit Survey
        </button>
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
    background: "linear-gradient(135deg, #f0f4ff, #f9fafb)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "30px"
  },
  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "14px",
    width: "100%",
    maxWidth: "700px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.1)"
  },
  title: {
    textAlign: "center",
    marginBottom: "8px",
    color: "#111827"
  },
  subtitle: {
    textAlign: "center",
    fontSize: "14px",
    color: "#6b7280",
    marginBottom: "25px"
  },
  questionBox: {
    marginBottom: "18px",
    padding: "14px",
    borderRadius: "10px",
    background: "#f9fafb",
    border: "1px solid #e5e7eb"
  },
  question: {
    marginBottom: "10px",
    fontWeight: "500",
    color: "#1f2937"
  },
  select: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px"
  },
  button: {
    width: "100%",
    marginTop: "20px",
    background: "#16a34a",
    color: "#ffffff",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer"
  }
};

export default Survey;
