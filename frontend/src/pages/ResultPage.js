// src/pages/ResultPage.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function ResultPage() {
  const { state } = useLocation(); // contains score, total, details, correct, wrong, not_attempted
  const navigate = useNavigate();

  if (!state) return <p className="text-center mt-4">No result available.</p>;

  const { score, total, details, correct, wrong, not_attempted } = state;

  const pieData = [
    { name: "Correct", value: correct, color: "#28a745" },
    { name: "Wrong", value: wrong, color: "#dc3545" },
    { name: "Unattempted", value: not_attempted, color: "#ffc107" },
  ];

  return (
    <div className="container mt-4">
      <div className="card shadow-sm p-4 mb-4">
        <h2 className="text-primary mb-3">Test Result</h2>
        <h4>
          Score: <span className="text-success">{score}</span> / {total}
        </h4>

        {/* Pie Chart */}
        <div className="my-4" style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Question Details */}
        <div className="mt-3">
          <h5>Question Details:</h5>
          {details.map((q, idx) => (
            <div key={idx} className="card mb-2 p-3 shadow-sm">
              <p>
                <strong>Q{idx + 1}:</strong> {q.question}
              </p>
              <p>
                Selected: {q.selected || "Not answered"} | Correct: {q.correct} |{" "}
                {q.is_correct ? (
                  <span className="text-success">✅ Correct</span>
                ) : q.selected ? (
                  <span className="text-danger">❌ Wrong</span>
                ) : (
                  <span className="text-warning">⚠️ Not Attempted</span>
                )}
              </p>
            </div>
          ))}
        </div>

        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
