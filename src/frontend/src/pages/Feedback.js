import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { sendFeedback } from "../api"; // backend API

function Feedback() {
  const [teachers, setTeachers] = useState([]);
  const [teacherId, setTeacherId] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  // --------------------------------------------------
  // Load all teachers from backend API
  // --------------------------------------------------
  useEffect(() => {
    async function loadTeachers() {
      try {
        const res = await fetch("http://localhost:8000/users/teachers");
        const data = await res.json();
        setTeachers(data.teachers || []);
      } catch (err) {
        console.error("Error loading teachers:", err);
        alert("Failed to load teachers");
      }
    }

    loadTeachers();
  }, []);

  // --------------------------------------------------
  // Submit Feedback
  // --------------------------------------------------
  const handleSubmit = async () => {
    if (!teacherId || !text.trim()) {
      alert("Please select a teacher and write some feedback.");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("User not logged in!");
      return;
    }

    const payload = {
      teacherId: teacherId,
      studentName: user.userId,
      text: text,
      rating: 5,
      mood: "Neutral"
    };

    try {
      setLoading(true);
      const res = await sendFeedback(payload);

      if (res.status === "saved") {
        alert("Feedback submitted successfully!");
        setTeacherId("");
        setText("");
      } else {
        alert("Failed to submit feedback.");
      }
    } catch (err) {
      console.error("Feedback submit error:", err);
      alert("Server error while submitting feedback.");
    }

    setLoading(false);
  };

  return (
    <div className="app-container">
      <div className="main-content">

        <Sidebar role="Student" />

        <main className="page">
          <h2 style={{ fontSize: "1.2rem", fontWeight: 600 }}>Give Feedback</h2>

          {/* TEACHER SELECT */}
          <label style={{ fontSize: "0.9rem", marginTop: 10 }}>Select Teacher</label>

          <select
            className="input"
            style={{ marginTop: "0.4rem" }}
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
          >
            <option value="">-- Choose Teacher --</option>
            {teachers.map((t) => (
              <option key={t._id} value={t._id}>
                {t.name}
              </option>
            ))}
          </select>

          {/* FEEDBACK INPUT */}
          <textarea
            className="input"
            rows={4}
            placeholder="Write your anonymous feedback..."
            style={{ marginTop: "0.8rem" }}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          {/* SUBMIT BUTTON */}
          <button
            className="button-primary"
            style={{ marginTop: "0.8rem" }}
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Feedback"}
          </button>
        </main>
      </div>
    </div>
  );
}

export default Feedback;
