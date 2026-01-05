import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

const API = "http://localhost:5000";

function AdminCharts() {
  const [data, setData] = useState([]);
  const [type, setType] = useState("daily");

  useEffect(() => {
    axios
      .get(`${API}/admin/analytics?type=${type}`)
      .then(res => setData(res.data));
  }, [type]);

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>📊 Mental Health Trends</h3>

      {/* DROPDOWN */}
      <div style={styles.dropdownWrapper}>
        <select
          value={type}
          onChange={e => setType(e.target.value)}
          style={styles.select}
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      {/* LINE CHART */}
      <div style={styles.chartWrapper}>
        <LineChart
          width={750}
          height={320}
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="period" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Line
            type="monotone"
            dataKey="total"
            name="Total Surveys"
            stroke="#8884d8"
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="emergency"
            name="High Risk Cases"
            stroke="#ff4d4f"
            strokeWidth={2}
          />
        </LineChart>
      </div>
    </div>
  );
}

const styles = {
  container: {
    marginTop: "40px",
    padding: "20px",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    maxWidth: "800px",
  },
  title: {
    marginBottom: "20px",
    color: "#0f172a"
  },
  dropdownWrapper: {
    marginBottom: "20px"
  },
  select: {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "1px solid #cbd5f5",
    cursor: "pointer",
    fontSize: "14px"
  },
  chartWrapper: {
    overflowX: "auto"
  }
};

export default AdminCharts;
