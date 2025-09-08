import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/auth";
import Notes from "./Notes";
import Overview from "./Overview";
import DashboardInfo from "./DashboardInfo"; // NEW

export default function Dashboard() {
  const navigate = useNavigate();

  const [attempts, setAttempts] = useState([]);
  const [activeSection, setActiveSection] = useState("overview"); 
  const [user, setUser] = useState(null);
  const [selectedAttempt, setSelectedAttempt] = useState(null);
  const [showScores, setShowScores] = useState(true);
  const [showInfo, setShowInfo] = useState(true); // NEW

  useEffect(() => {
    fetchAttempts();
    fetchUser();
  }, []);

  const fetchAttempts = async () => {
    try {
      const res = await API.get("attempts/");
      setAttempts(res.data);
    } catch (err) {
      console.error("Failed to load attempts", err);
    }
  };

  const fetchUser = async () => {
    try {
      const res = await API.get("auth/user/");
      setUser(res.data);
    } catch (err) {
      console.error("Failed to load user", err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  const handleContinue = () => {
    setShowInfo(false); // hide info and show dashboard
  };

  const renderScores = () => {
    if (selectedAttempt) {
      return (
        <div>
          <button
            className="btn btn-outline-secondary mb-3"
            onClick={() => setSelectedAttempt(null)}
          >
            ← Back to Scores
          </button>
          <h4>{selectedAttempt.test_title} - Result</h4>
          <p>
            <strong>Status:</strong>{" "}
            {selectedAttempt.completed ? "Completed" : "In Progress"}
          </p>
          <p>
            <strong>Score:</strong> {selectedAttempt.score ?? "N/A"}
          </p>
        </div>
      );
    }

    return (
      <div>
        <h4 className="mb-3 d-flex justify-content-between align-items-center">
          Scores
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => setShowScores(!showScores)}
          >
            {showScores ? "Hide" : "Show"}
          </button>
        </h4>

        {showScores &&
          (attempts.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-sm table-hover align-middle shadow-sm">
                <thead className="table-primary">
                  <tr>
                    <th>Test</th>
                    <th>Status</th>
                    <th>Score</th>
                  </tr>
                </thead>
                <tbody>
                  {attempts.map((a) => (
                    <tr
                      key={a.id}
                      style={{ cursor: "pointer" }}
                      onClick={() => setSelectedAttempt(a)}
                    >
                      <td>{a.test_title}</td>
                      <td>
                        {a.completed ? (
                          <span className="badge bg-success">Completed</span>
                        ) : (
                          <span className="badge bg-warning text-dark">
                            In Progress
                          </span>
                        )}
                      </td>
                      <td>
                        <span className="badge bg-primary fs-6">
                          {a.score ?? "N/A"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted">No scores available yet.</p>
          ))}
      </div>
    );
  };

  const renderSection = () => {
    switch (activeSection) {
      case "overview":
        return <Overview attempts={attempts} />;
      case "notes":
        return <Notes />;
      case "scores":
      default:
        return renderScores();
    }
  };

  // SHOW Info page first
  if (showInfo) return <DashboardInfo user={user} onContinue={handleContinue} />;

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <div
        className="bg-light border-end p-3"
        style={{ width: "220px", minHeight: "100vh" }}
      >
        <h4 className="mb-4 text-primary">Dashboard</h4>
        <p className="fw-bold text-success">
          Welcome, {user ? user.full_name : "User"}
        </p>
        <ul className="nav flex-column">
          <li className="nav-item">
            <button
              className={`btn w-100 text-start mb-2 ${
                activeSection === "overview"
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
              onClick={() => setActiveSection("overview")}
            >
              Overview
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`btn w-100 text-start mb-2 ${
                activeSection === "scores"
                  ? "btn-primary"
                  : "btn-outline-primary"
              }`}
              onClick={() => setActiveSection("scores")}
            >
              Scores
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`btn w-100 text-start mb-2 ${
                activeSection === "notes" ? "btn-primary" : "btn-outline-primary"
              }`}
              onClick={() => setActiveSection("notes")}
            >
              Notes
            </button>
          </li>
          <li className="nav-item mt-3">
            <button className="btn btn-danger w-100" onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4">{renderSection()}</div>
    </div>
  );
}
