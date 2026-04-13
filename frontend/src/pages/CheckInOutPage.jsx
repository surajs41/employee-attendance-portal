import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function CheckInOutPage() {
  const [statusData, setStatusData] = useState(null);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const loadStatus = async () => {
    try {
      const response = await api.get("/api/attendance/today-status");
      setStatusData(response.data);
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const doCheckIn = async () => {
    setMsg("");
    try {
      const response = await api.post("/api/attendance/check-in");
      setStatusData(response.data);
      setMsg("Checked in done");
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }
      setMsg(error.response?.data?.message || "Check in failed");
    }
  };

  const doCheckOut = async () => {
    setMsg("");
    try {
      const response = await api.post("/api/attendance/check-out");
      setStatusData(response.data);
      setMsg("Checked out done");
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }
      setMsg(error.response?.data?.message || "Check out failed");
    }
  };

  return (
    <div className="card">
      <h2>Check In / Check Out</h2>
      <p>
        Status:{" "}
        <span className="status-pill status-info">
          {statusData?.status || "NOT_CHECKED_IN"}
        </span>
      </p>
      <p>Check-in: {statusData?.checkInTime ? new Date(statusData.checkInTime).toLocaleString() : "-"}</p>
      <p>Check-out: {statusData?.checkOutTime ? new Date(statusData.checkOutTime).toLocaleString() : "-"}</p>
      <div className="row">
        <button className="btn-checkin" onClick={doCheckIn}>Check In</button>
        <button className="btn-checkout" onClick={doCheckOut}>Check Out</button>
      </div>
      {msg && <p className="hint">{msg}</p>}
    </div>
  );
}
