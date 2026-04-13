import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function TimesheetPage() {
  const [month, setMonth] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [rows, setRows] = useState([]);
  const navigate = useNavigate();

  const loadTimesheet = async () => {
    try {
      const params = {};
      if (month) {
        params.month = month;
      } else if (startDate && endDate) {
        params.startDate = startDate;
        params.endDate = endDate;
      }

      const response = await api.get("/api/attendance/timesheet", { params });
      setRows(response.data);
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
  };

  return (
    <div className="card">
      <h2>Timesheet</h2>
      <div className="row">
        <div>
          <label>By month</label>
          <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
        </div>
        <div>
          <label>Start date</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>
        <div>
          <label>End date</label>
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </div>
      </div>
      <button onClick={loadTimesheet}>Load Records</button>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Total Hours</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item.id}>
                <td>{item.attendanceDate}</td>
                <td>{item.checkInTime ? new Date(item.checkInTime).toLocaleTimeString() : "-"}</td>
                <td>{item.checkOutTime ? new Date(item.checkOutTime).toLocaleTimeString() : "-"}</td>
                <td>{item.totalHours || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
