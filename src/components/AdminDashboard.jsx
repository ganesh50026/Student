import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import AdminCharts from "./AdminCharts";

const API = "http://localhost:5000";

function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [emergencyList, setEmergencyList] = useState([]);

  /* =========================
     FETCH STATS & EMERGENCIES
  ========================= */
  useEffect(() => {
    axios.get(`${API}/admin/stats`).then(res => setStats(res.data));
    axios.get(`${API}/admin/emergency`).then(res => setEmergencyList(res.data));
  }, []);

  /* =========================
     EXPORT HANDLER
  ========================= */
  const exportFile = (type) => {
    window.open(`http://localhost:5000/admin/export/${type}`);
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <h2 style={styles.title}>🛠 Admin Dashboard</h2>

      {/* NAVIGATION */}
      <div style={styles.nav}>
        <Link to="/admin/emergency" style={styles.link}>
          🚨 Go to Emergency Management
        </Link>
      </div>

      {/* OVERALL STATS */}
      <div style={styles.statsBox}>
        <h3 style={styles.statsText}>Total Surveys: {stats.total || 0}</h3>
        <h3 style={{ ...styles.statsText, color: "#dc2626" }}>
          High Risk Students: {stats.emergency || 0}
        </h3>
      </div>

      {/* EXPORT BUTTONS */}
      <div style={styles.exportBox}>
        <button style={{ ...styles.button, backgroundColor: "#28a745" }} onClick={() => exportFile("csv")}>
          ⬇ Export CSV
        </button>
        <button style={{ ...styles.button, backgroundColor: "#dc2626", marginLeft: "10px" }} onClick={() => exportFile("pdf")}>
          ⬇ Export PDF
        </button>
      </div>

      {/* EMERGENCY STUDENT LIST */}
      <h3 style={styles.sectionTitle}>🚨 High Risk Student List (Summary)</h3>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Username</th>
              <th style={styles.th}>Score</th>
            </tr>
          </thead>
          <tbody>
            {emergencyList.map(s => (
              <tr key={s.id} style={styles.tr}>
                <td style={styles.td}>{s.id}</td>
                <td style={styles.td}>{s.username}</td>
                <td style={{ ...styles.td, color: "#dc2626", fontWeight: "bold" }}>{s.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CHARTS */}
      <div style={styles.chartsBox}>
        <AdminCharts />
      </div>
    </div>
  );
}

/* =========================
   STYLES
========================= */
const styles = {
  container: {
    padding: "25px",
    fontFamily: "Arial, sans-serif",
    background: "#f8fafc",
    minHeight: "100vh"
  },
  title: {
    marginBottom: "20px",
    color: "#0f172a"
  },
  nav: {
    marginBottom: "25px"
  },
  link: {
    fontWeight: "bold",
    textDecoration: "none",
    color: "#007BFF"
  },
  statsBox: {
    marginBottom: "25px",
    backgroundColor: "#f8f9fa",
    padding: "15px",
    borderRadius: "8px",
    maxWidth: "400px"
  },
  statsText: {
    margin: "5px 0"
  },
  exportBox: {
    marginBottom: "25px"
  },
  button: {
    padding: "8px 15px",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  sectionTitle: {
    marginBottom: "10px"
  },
  tableWrapper: {
    overflowX: "auto",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left"
  },
  thead: {
    backgroundColor: "#1e293b"
  },
  th: {
    color: "white",
    padding: "12px",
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
  chartsBox: {
    marginTop: "30px",
    maxWidth: "800px"
  }
};

export default AdminDashboard;
