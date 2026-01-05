import { useEffect, useState } from "react";
import axios from "axios";
import { translations } from "../i18n/translations";

const API = "http://localhost:5000";

function AdminEmergency() {
  const [emergencies, setEmergencies] = useState([]);
  const [lang, setLang] = useState("en");

  const t = translations[lang];

  /* =========================
     FETCH EMERGENCY LIST
  ========================= */
  const fetchEmergencies = async () => {
    try {
      const res = await axios.get(`${API}/admin/emergency`);
      setEmergencies(res.data);
    } catch (err) {
      console.error("Failed to load emergencies", err);
    }
  };

  useEffect(() => {
    fetchEmergencies();
  }, []);

  /* =========================
     ACKNOWLEDGE EMERGENCY
  ========================= */
  const acknowledge = async (id) => {
    try {
      await axios.put(`${API}/admin/emergency/${id}/acknowledge`);
      setEmergencies(prev =>
        prev.map(e =>
          e.id === id ? { ...e, status: "REVIEWED" } : e
        )
      );
    } catch (err) {
      console.error("Acknowledge failed", err);
    }
  };

  /* =========================
     SAVE COUNSELOR NOTES
  ========================= */
  const saveNotes = async (id, notes) => {
    try {
      await axios.put(`${API}/admin/emergency/${id}/notes`, { notes });
      setEmergencies(prev =>
        prev.map(e =>
          e.id === id ? { ...e, counselor_notes: notes } : e
        )
      );
    } catch (err) {
      console.error("Saving notes failed", err);
    }
  };

  /* =========================
     MARK FOLLOW-UP DONE
  ========================= */
  const markDone = async (id) => {
    try {
      await axios.put(`${API}/admin/emergency/${id}/followup`);
      setEmergencies(prev =>
        prev.map(e =>
          e.id === id ? { ...e, follow_up_status: "DONE" } : e
        )
      );
    } catch (err) {
      console.error("Follow-up update failed", err);
    }
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        <h2 style={styles.title}>🚨 {t.title}</h2>

        <select
          value={lang}
          onChange={e => setLang(e.target.value)}
          style={styles.languageSelect}
        >
          <option value="en">English</option>
          <option value="ta">தமிழ்</option>
          <option value="hi">हिन्दी</option>
        </select>
      </div>

      {/* TABLE */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeadRow}>
              <th style={styles.th}>{t.user}</th>
              <th style={styles.th}>{t.score}</th>
              <th style={styles.th}>{t.status}</th>
              <th style={styles.th}>{t.notes}</th>
              <th style={styles.th}>{t.followUp}</th>
              <th style={styles.th}>{t.action || "Action"}</th>
            </tr>
          </thead>

          <tbody>
            {emergencies.map(e => (
              <tr key={e.id} style={styles.tr}>
                <td style={styles.td}>{e.username}</td>

                <td style={{ ...styles.td, color: "#dc2626", fontWeight: "bold" }}>
                  {e.score}
                </td>

                <td
                  style={{
                    ...styles.td,
                    fontWeight: "bold",
                    color: e.status === "PENDING" ? "#dc2626" : "#16a34a"
                  }}
                >
                  {e.status === "PENDING" ? t.pending : t.reviewed}
                </td>

                {/* Counselor Notes */}
                <td style={styles.td}>
                  <textarea
                    value={e.counselor_notes || ""}
                    onChange={ev => saveNotes(e.id, ev.target.value)}
                    style={styles.textarea}
                    placeholder={t.notes}
                  />
                </td>

                {/* Follow-up */}
                <td style={styles.td}>
                  {e.follow_up_status === "PENDING" ? (
                    <button
                      style={styles.followBtn}
                      onClick={() => markDone(e.id)}
                    >
                      {t.markDone}
                    </button>
                  ) : (
                    <span style={styles.done}>✅ {t.done}</span>
                  )}
                </td>

                {/* Acknowledge */}
                <td style={styles.td}>
                  {e.status === "PENDING" && (
                    <button
                      onClick={() => acknowledge(e.id)}
                      style={styles.ackBtn}
                    >
                      {t.acknowledge}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================
   INLINE STYLES
========================= */
const styles = {
  container: {
    padding: "25px",
    background: "#f8fafc",
    minHeight: "100vh"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  },
  title: {
    color: "#0f172a"
  },
  languageSelect: {
    padding: "8px 10px",
    borderRadius: "8px",
    border: "1px solid #cbd5f5",
    cursor: "pointer"
  },
  tableWrapper: {
    overflowX: "auto",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  tableHeadRow: {
    background: "#1e293b"
  },
  th: {
    color: "white",
    padding: "12px",
    textAlign: "left",
    fontSize: "14px"
  },
  tr: {
    borderBottom: "1px solid #e5e7eb"
  },
  td: {
    padding: "10px",
    fontSize: "14px",
    verticalAlign: "top"
  },
  textarea: {
    width: "100%",
    minHeight: "50px",
    borderRadius: "6px",
    border: "1px solid #cbd5f5",
    padding: "6px",
    resize: "vertical"
  },
  followBtn: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  ackBtn: {
    background: "#dc2626",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  done: {
    color: "#16a34a",
    fontWeight: "bold"
  }
};

export default AdminEmergency;
