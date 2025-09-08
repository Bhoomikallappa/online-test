// src/pages/Overview.js
import React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export default function Overview({ attempts }) {
  const completed = attempts.filter((a) => a.completed).length;
  const pending = attempts.filter((a) => !a.completed).length;

  const avgScore =
    attempts.length > 0
      ? (
          attempts
            .filter((a) => a.score !== null)
            .reduce((sum, a) => sum + a.score, 0) /
          attempts.filter((a) => a.score !== null).length
        ).toFixed(2)
      : "N/A";

  // Bar chart → scores per test
  const scoreData = attempts.map((a) => ({
    name: a.test_title,
    score: a.score ?? 0,
  }));

  // Pie chart → status counts
  const pieData = [
    { name: "Completed", value: completed },
    { name: "Pending", value: pending },
  ];
  const COLORS = ["#28a745", "#ffc107"];

  // Line chart → progress over time
  const progressData = attempts
    .filter((a) => a.completed && a.score !== null)
    .map((a) => ({
      date: a.submitted_at
        ? new Date(a.submitted_at).toLocaleDateString()
        : "Not Submitted",
      score: a.score,
    }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div>
      <h3 className="mb-4">📊 Overview</h3>

      {/* Summary Cards */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h5 className="card-title">Completed Tests</h5>
              <p className="display-6 text-success">{completed}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h5 className="card-title">Pending Tests</h5>
              <p className="display-6 text-warning">{pending}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center">
              <h5 className="card-title">Average Score</h5>
              <p className="display-6 text-primary">{avgScore}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="row g-4">
        {/* Bar Chart */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-center mb-3">Scores by Test</h5>
              {scoreData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={scoreData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#007bff" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted text-center">
                  No test scores available yet.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-center mb-3">Test Status</h5>
              <ResponsiveContainer width="100%" height={300}>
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
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Line Chart */}
      <div className="row g-4 mt-4">
        <div className="col-md-12">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-center mb-3">
                Progress Over Time
              </h5>
              {progressData.length > 0 ? (
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#28a745"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-muted text-center">
                  No progress data available yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
