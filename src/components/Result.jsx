import EmergencyAlert from "./EmergencyAlert";

function Result({ score }) {
  const interpretScore = (score) => {
    if (score <= 4) {
      return {
        level: "Minimal / No Depression",
        advice: "You seem to be doing well. Maintain healthy habits."
      };
    } else if (score <= 9) {
      return {
        level: "Mild Depression",
        advice: "Try stress management, exercise, and proper sleep."
      };
    } else if (score <= 14) {
      return {
        level: "Moderate Depression",
        advice: "Consider talking to a counselor or trusted person."
      };
    } else if (score <= 19) {
      return {
        level: "Moderately Severe Depression",
        advice: "Professional mental health support is recommended."
      };
    } else {
      return {
        level: "Severe Depression",
        advice: "Please seek immediate professional help."
      };
    }
  };

  const result = interpretScore(score);
  const isEmergency = score >= 15;

  return (
    <div style={styles.page}>
      <div
        style={{
          ...styles.card,
          borderLeft: isEmergency
            ? "8px solid #dc2626"
            : "8px solid #16a34a",
          background: isEmergency ? "#fff1f2" : "#ecfdf5"
        }}
      >
        <h2 style={styles.title}>📊 Assessment Result</h2>

        <div style={styles.scoreBox}>
          <span style={styles.scoreLabel}>Your PHQ-9 Score</span>
          <span
            style={{
              ...styles.score,
              color: isEmergency ? "#dc2626" : "#16a34a"
            }}
          >
            {score}
          </span>
        </div>

        <h3
          style={{
            ...styles.level,
            color: isEmergency ? "#b91c1c" : "#047857"
          }}
        >
          {result.level}
        </h3>

        <p style={styles.advice}>
          {result.advice}
        </p>

        {/* 🚨 Emergency Alert */}
        {isEmergency && (
          <div style={styles.alert}>
            <EmergencyAlert />
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================
   INLINE STYLES
========================= */
const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    padding: "30px",
    background: "linear-gradient(135deg, #f0f4ff, #f9fafb)",
    minHeight: "100vh"
  },
  card: {
    width: "100%",
    maxWidth: "550px",
    padding: "28px",
    borderRadius: "14px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.12)"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#111827"
  },
  scoreBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#ffffff",
    padding: "16px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
  },
  scoreLabel: {
    fontSize: "14px",
    color: "#6b7280",
    fontWeight: "600"
  },
  score: {
    fontSize: "32px",
    fontWeight: "bold"
  },
  level: {
    textAlign: "center",
    marginBottom: "12px"
  },
  advice: {
    textAlign: "center",
    fontSize: "15px",
    color: "#374151",
    lineHeight: "1.6"
  },
  alert: {
    marginTop: "20px",
    padding: "15px",
    borderRadius: "10px",
    background: "#fee2e2"
  }
};

export default Result;
