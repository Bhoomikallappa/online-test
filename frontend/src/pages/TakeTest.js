// src/pages/TakeTest.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/auth";

export default function TakeTest() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("topics/")
      .then((res) => setTopics(res.data))
      .catch(() => setError("⚠️ Failed to load topics"))
      .finally(() => setLoading(false));
  }, []);

  const handleTakeTest = (topic) => {
    navigate(`/test/${topic.id}`, { state: topic });
  };

  if (loading)
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="container mt-4">
        <div className="alert alert-danger shadow-sm">{error}</div>
      </div>
    );

  return (
    <div className="container mt-4">

      {/* Informational Banner */}
      <div className="card shadow-lg mb-4 border-0 bg-light rounded-3">
        <div className="card-body">
          <h4 className="card-title text-primary mb-3 fw-bold">
           How to Take Tests
          </h4>
          <p className="mb-3 fs-6">
            Practice makes perfect! Follow these tips to make the most of your tests:
          </p>
          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item d-flex align-items-center">
               <span className="ms-2">Manage your time carefully while attempting each test.</span>
            </li>
            <li className="list-group-item d-flex align-items-center">
              <span className="ms-2">Review your scores and progress after each attempt.</span>
            </li>
            <li className="list-group-item d-flex align-items-center">
               <span className="ms-2">Take notes to remember key concepts.</span>
            </li>
            <li className="list-group-item d-flex align-items-center">
               <span className="ms-2">Focus on areas where you need improvement.</span>
            </li>
          </ul>
          <p className="text-muted mt-2 fs-7">
            Click on any test below to start. Good luck!
          </p>
        </div>
      </div>

      {/* Available Tests */}
      <h2 className="mb-4 text-primary fw-bold">Available Tests</h2>

      {topics.length === 0 ? (
        <div className="alert alert-info shadow-sm">No topics available.</div>
      ) : (
        <div className="row g-4">
          {topics.map((topic) => (
            <div key={topic.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-primary border-start border-4 rounded-4 hover-shadow">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-primary fw-semibold">{topic.title}</h5>
                  <p className="card-text text-muted mb-4">
                    Ready to take a test on this topic.
                  </p>
                  <div className="mt-auto">
                    <button
                      className="btn btn-primary w-100 rounded-pill fw-semibold"
                      onClick={() => handleTakeTest(topic)}
                    >
                      Take Test
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
