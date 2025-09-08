// src/pages/DashboardInfo.js
import React from "react";

export default function DashboardInfo({ user, onContinue }) {
  return (
    <div className="container mt-5">
      <div className="card shadow-lg border-0">
        <div className="row g-0">
          {/* Content Section */}
          <div className="col-12">
            <div className="card-body">
              <h3 className="card-title text-primary mb-3">
                Welcome, {user ? user.full_name : "User"}!
              </h3>
              <p className="lead">
                Here's your dashboard overview. Start exploring your learning journey:
              </p>
              <ul className="list-group list-group-flush mb-3">
                <li className="list-group-item">
                  📊 <strong>Progress & Scores:</strong> Track your completed tests and latest results.
                </li>
                <li className="list-group-item">
                  📝 <strong>Notes:</strong> Save, review, and manage important study notes.
                </li>
                <li className="list-group-item">
                  📈 <strong>Analytics:</strong> Detailed visualizations of your performance and improvement trends.
                </li>
                <li className="list-group-item">
                  🖥️ <strong>Online Tests:</strong> Access a wide range of practice tests anytime, anywhere.
                </li>
                <li className="list-group-item">
                  ⏱️ <strong>Time Management:</strong> Monitor the time you spend on each test to improve efficiency.
                </li>
                <li className="list-group-item">
                  🏆 <strong>Achievements:</strong> Earn badges and milestones as you complete more tests.
                </li>
                <li className="list-group-item">
                  💡 <strong>Tips & Resources:</strong> Explore recommended notes and strategies to boost your learning.
                </li>
              </ul>
              <p className="text-muted">
                Use this dashboard to plan your study schedule, attempt tests regularly, and track your growth. 
                Remember, consistent practice is the key to improvement!
              </p>
              <button
                className="btn btn-primary btn-lg mt-3"
                onClick={onContinue}
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
