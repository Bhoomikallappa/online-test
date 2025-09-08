// src/pages/TestInfo.js
import React from "react";

export default function TestInfo({ onContinue }) {
  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-primary mb-3">Welcome to the Test Portal</h3>
          <p>
            Here you can take practice tests to evaluate your knowledge, track your progress, and improve your skills.
          </p>
          <p>
            Each test is timed and will be scored automatically. Make sure you are ready before starting.
          </p>
          <p>
            Click the button below to see the available tests and start practicing!
          </p>
          <button className="btn btn-primary mt-3" onClick={onContinue}>
            Continue to Tests
          </button>
        </div>
      </div>
    </div>
  );
}
