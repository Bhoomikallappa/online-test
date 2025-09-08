import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/auth";

export default function QuestionView() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes
  const [attemptId, setAttemptId] = useState(null);

  // Fetch questions + start attempt
  useEffect(() => {
    // Fetch questions
    API.get(`questions/${testId}/?format=json`)
      .then((res) => {
        setQuestions(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load questions.");
        setLoading(false);
      });

    // Start test attempt
    API.post(`start-test/${testId}/`)
      .then((res) => {
        setAttemptId(res.data.attempt_id);
      })
      .catch((err) => console.error("Failed to start attempt", err));
  }, [testId]);

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      handleSubmit(); // Auto-submit when timer ends
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  if (loading) return <p>Loading questions...</p>;
  if (error) return <p>{error}</p>;
  if (questions.length === 0) return <p>No questions available.</p>;

  const currentQuestion = questions[currentIndex];

  // Select option (send 'A', 'B', 'C', 'D')
  const handleOptionSelect = (optionKey) => {
    setSelectedOptions({
      ...selectedOptions,
      [currentQuestion.id]: optionKey,
    });
  };

  // Submit test to backend
  const handleSubmit = () => {
    if (!attemptId) {
      alert("Attempt not started properly.");
      return;
    }

    API.post(`submit-attempt/${attemptId}/`, { answers: selectedOptions })
      .then((res) => {
        // Go to ResultPage with backend response
        navigate(`/result/${testId}`, { state: res.data });
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to submit test. Try again.");
      });
  };

  // Timer format
  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, "0")}:${sec
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between mb-3">
        <h3>
          Question {currentIndex + 1} of {questions.length}
        </h3>
        <h5>Time Left: {formatTime(timeLeft)}</h5>
      </div>

      <div className="card mb-3">
        <div className="card-body">
          <p>
            <strong>{currentQuestion.text}</strong>
          </p>
          <div className="d-flex flex-column">
            {["A", "B", "C", "D"].map((key) => (
              <button
                key={key}
                className={`btn mb-2 ${
                  selectedOptions[currentQuestion.id] === key
                    ? "btn-success"
                    : "btn-outline-primary"
                }`}
                onClick={() => handleOptionSelect(key)}
              >
                {currentQuestion[`option_${key.toLowerCase()}`]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-between">
        {currentIndex > 0 && (
          <button
            className="btn btn-secondary"
            onClick={() => setCurrentIndex(currentIndex - 1)}
          >
            Previous
          </button>
        )}

        {currentIndex < questions.length - 1 ? (
          <button
            className="btn btn-secondary"
            onClick={() => setCurrentIndex(currentIndex + 1)}
          >
            Next
          </button>
        ) : (
          <button className="btn btn-primary" onClick={handleSubmit}>
            Submit Test
          </button>
        )}
      </div>
    </div>
  );
}
