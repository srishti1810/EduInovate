// src/pages/TeacherProfile.js
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
// optional api
import { fetchFeedbackReport } from "../api";

export default function TeacherProfile() {
  const { teacherId } = useParams(); // e.g. "mehta"
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        if (typeof fetchFeedbackReport === "function") {
          // Example: server expects teacherId param
          const resp = await fetchFeedbackReport(teacherId);
          if (resp && resp.feedback) {
            if (mounted) { setFeedback(resp.feedback); setLoading(false); return; }
          }
        }
      } catch (e) {
        console.warn("fetchFeedbackReport error", e);
      }

      // fallback dummy
      if (mounted) {
        setFeedback([
          { id: 1, student: "Suresh", text: "Please slow down while explaining.", rating: 3, mood: "Confused" },
          { id: 2, student: "Priya", text: "Examples were very helpful.", rating: 5, mood: "Positive" },
        ]);
        setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [teacherId]);

  return (
    <div className="app-container">
      <div className="main-content">
        <Sidebar role="Admin" />
        <main className="page">
          <h2 style={{ fontSize: "1.2rem", marginBottom: 6 }}>Teacher — {teacherId}</h2>
          <p style={{ color: "#9ca3af", marginBottom: 12 }}>Recent feedback for this teacher</p>

          {loading ? (
            <div>Loading…</div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Feedback</th>
                  <th>Rating</th>
                  <th>Mood</th>
                </tr>
              </thead>
              <tbody>
                {feedback.map((f) => (
                  <tr key={f.id}>
                    <td>{f.id}</td>
                    <td>{f.student || "Anonymous"}</td>
                    <td>{f.text}</td>
                    <td>{f.rating ? `${f.rating}/5` : "—"}</td>
                    <td>{f.mood}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </main>
      </div>
    </div>
  );
}
