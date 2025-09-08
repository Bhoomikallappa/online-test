import { useEffect, useState } from "react";
import API from "../services/auth"; // axios instance

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await API.get("notes/"); // axios instance has baseURL
        setNotes(res.data);
      } catch (err) {
        console.error(err);
        setError("⚠️ Failed to load notes. Make sure you are logged in.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);

  if (loading)
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading notes...</span>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="container mt-4">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-primary fw-bold">Available Notes</h2>

      {notes.length === 0 ? (
        <div className="alert alert-info">No notes uploaded yet.</div>
      ) : (
        <div className="row">
          {notes.map((note) => (
            <div key={note.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card shadow-sm h-100 border-0">
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title text-dark fw-semibold">
                    {note.title}
                  </h5>

                  {/* Buttons row */}
                  <div className="mt-auto d-flex gap-2">
                    <a
                      href={note.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm w-50"
                    >
                      📄 View PDF
                    </a>
                    <a
                      href={note.file}
                      download
                      className="btn btn-success btn-sm w-50"
                    >
                      ⬇️ Download
                    </a>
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
