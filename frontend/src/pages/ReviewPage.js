import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import API from "../services/auth";

export default function ReviewPage() {
  const { state } = useLocation(); // data passed from QuestionView
  const navigate = useNavigate();
  const { testId } = useParams();   // still useful for displaying
  const [questions, setQuestions] = useState([]);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [loading, setLoading] = useState(true);

  // 👇 attemptId will come from QuestionView -> navigate("/review/:testId", { state: { attemptId, questions, selectedOptions }})
  const attemptId = state?.attemptId;

  useEffect(() => {
    if (state) {
      setQuestions(state.questions);
      setSelectedOptions(state.selectedOptions);
      setLoading(false);
    } else {
      // fallback if user refreshes
      API.get(`questions/${testId}/?format=json`)
        .then((res) => setQuestions(res.data))
        .finally(() => setLoading(false));
    }
  }, [state, testId]);

  const handleSubmitTest = () => {
    if (!questions.length) return alert("No questions to submit");
    if (!attemptId) return alert("No attempt found. Please restart the test.");

    API.post(`submit-attempt/${attemptId}/`, { answers: selectedOptions })
      .then((res) => {
        navigate(`/result/${testId}`, { state: res.data });
      })
      .catch((err) => {
        console.error("Submit error:", err.response?.data || err.message);
        alert("Failed to submit test. Try again.");
      });
  };

  if (loading) return <p>Loading review...</p>;

  return (
    <div className="container mt-4">
      <h2>Review Your Answers</h2>
      {questions.map((q, idx) => (
        <div key={q.id} className="card mb-2 p-3">
          <p>
            <strong>Q{idx + 1}: {q.text}</strong>
          </p>
          <p>Selected: {selectedOptions[q.id] || "Not answered"}</p>
        </div>
      ))}
      <button className="btn btn-primary mt-3" onClick={handleSubmitTest}>
        Submit Test
      </button>
    </div>
  );
}
