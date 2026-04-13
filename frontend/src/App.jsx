import { Link, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CheckInOutPage from "./pages/CheckInOutPage";
import TimesheetPage from "./pages/TimesheetPage";
import LeavePage from "./pages/LeavePage";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function TopNav() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const hasToken = Boolean(localStorage.getItem("token"));
  if (!hasToken) return null;

  return (
    <div className="nav">
      <Link to="/">Check In/Out</Link>
      <Link to="/timesheet">Timesheet</Link>
      <Link to="/leave">Apply Leave</Link>
      <button className="btn-logout" onClick={logout}>Logout</button>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-wrap">
      <TopNav />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <CheckInOutPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/timesheet"
          element={
            <ProtectedRoute>
              <TimesheetPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/leave"
          element={
            <ProtectedRoute>
              <LeavePage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}
