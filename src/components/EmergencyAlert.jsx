function EmergencyAlert() {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        🚨 Immediate Support Recommended
      </div>

      <p style={styles.message}>
        Your responses indicate <b>high emotional distress</b>.
        You are not alone, and help is available.
        Please consider reaching out to one of the trusted support options below.
      </p>

      <ul style={styles.list}>
        <li style={styles.item}>
          🎓 <b>College Counselor / Faculty Mentor</b>
        </li>
        <li style={styles.item}>
          📞 <b>India Suicide Prevention Helpline:</b> 9152987821
        </li>
        <li style={styles.item}>
          ☎ <b>AASRA Helpline (24×7):</b> 9820466726
        </li>
      </ul>

      <div style={styles.footer}>
        If you are in immediate danger, please seek help right now.
      </div>
    </div>
  );
}

/* =========================
   INLINE STYLES
========================= */
const styles = {
  container: {
    marginTop: "15px",
    padding: "20px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #fee2e2, #fff1f2)",
    border: "1px solid #fca5a5",
    boxShadow: "0 6px 15px rgba(220,38,38,0.15)"
  },
  header: {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#b91c1c",
    marginBottom: "10px"
  },
  message: {
    fontSize: "14px",
    color: "#374151",
    lineHeight: "1.6",
    marginBottom: "12px"
  },
  list: {
    paddingLeft: "18px",
    marginBottom: "12px"
  },
  item: {
    marginBottom: "8px",
    fontSize: "14px",
    color: "#111827"
  },
  footer: {
    marginTop: "10px",
    fontSize: "13px",
    fontWeight: "600",
    color: "#7f1d1d"
  }
};

export default EmergencyAlert;
