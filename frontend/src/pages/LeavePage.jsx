import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function LeavePage() {
  const [formData, setFormData] = useState({
    startDate: "",
    endDate: "",
    leaveType: "",
    reason: "",
  });
  const [rows, setRows] = useState([]);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const loadLeaves = async () => {
    try {
      const response = await api.get("/api/leave");
      setRows(response.data);
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    loadLeaves();
  }, []);

  const submitLeave = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await api.post("/api/leave", formData);
      setMsg("Leave request submitted");
      setFormData({
        startDate: "",
        endDate: "",
        leaveType: "",
        reason: "",
      });
      loadLeaves();
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }
      setMsg(error.response?.data?.message || "Leave request failed");
    }
  };

  const getStatusClass = (statusValue) => {
    const value = String(statusValue || "").toLowerCase();
    if (value === "pending") return "status-pill status-pending";
    if (value === "approved") return "status-pill status-approved";
    if (value === "rejected") return "status-pill status-rejected";
    return "status-pill status-info";
  };

  return (
    <div className="card">
      <h2>Apply Leave</h2>
      <form onSubmit={submitLeave}>
        <label>Start date</label>
        <input
          type="date"
          value={formData.startDate}
          onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
        />
        <label>End date</label>
        <input
          type="date"
          value={formData.endDate}
          onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
        />
        <label>Leave type</label>
        <input
          value={formData.leaveType}
          onChange={(e) => setFormData({ ...formData, leaveType: e.target.value })}
          placeholder="Sick / Casual / Other"
        />
        <label>Reason</label>
        <textarea
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
        />
        <button type="submit">Submit Leave</button>
      </form>
      {msg && <p className="hint">{msg}</p>}
      <h3>My leave requests</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Start</th>
              <th>End</th>
              <th>Type</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.startDate}</td>
                <td>{row.endDate}</td>
                <td>{row.leaveType}</td>
                <td>{row.reason}</td>
              <td>
                <span className={getStatusClass(row.status)}>{row.status}</span>
              </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
