
import React from "react";

export default function Home() {
  return (
    <div>
      {/* Hero Banner */}
      <div className="bg-primary text-white text-center py-5 shadow">
        <h1 className="display-4 fw-bold">Welcome to Test Portal</h1>
        <p className="lead mt-3">
          Unlock your potential with our practice tests and assessments.
        </p>
        <p>
          Tests are not just about scores — they help you identify strengths, 
          overcome weaknesses, and track progress on your learning journey.
        </p>
        <a href="/register" className="btn btn-light btn-lg mt-3">
          Get Started
        </a>
      </div>

    
      <div className="container my-5">
        <h2 className="text-center mb-4"></h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body text-center">
                <h5 className="card-title text-primary">Self-Assessment</h5>
                <p className="card-text">
                  Evaluate your understanding of topics and identify areas for improvement.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body text-center">
                <h5 className="card-title text-primary">Confidence Building</h5>
                <p className="card-text">
                  Regular practice boosts confidence and reduces exam anxiety.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body text-center">
                <h5 className="card-title text-primary">Track Progress</h5>
                <p className="card-text">
                  Monitor your scores and track improvement over time with detailed results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
