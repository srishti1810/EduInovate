import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import AttentionChart from "../components/AttentionChart";

function AdminDashboard() {
  const [teachers, setTeachers] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  const [analytics, setAnalytics] = useState({
    attentive: 0,
    confused: 0,
    distracted: 0
  });

  const [feedback, setFeedback] = useState([]);

  // -------------------------------------------------------------
  // 1️⃣ Fetch TEACHER LIST from backend
  // -------------------------------------------------------------
  useEffect(() => {
    async function loadTeachers() {
      try {
        const res = await fetch("http://localhost:8000/users/teachers");
        const data = await res.json();

        setTeachers(data.teachers || []);

        if (data.teachers.length > 0) {
          setSelectedTeacher(data.teachers[0]._id); // default first teacher
        }
      } catch (err) {
        console.error("Failed to load teacher list", err);
      }
    }

    loadTeachers();
  }, []);

  // -------------------------------------------------------------
  // 2️⃣ Fetch analytics + feedback whenever teacher changes
  // -------------------------------------------------------------
  useEffect(() => {
    if (!selectedTeacher) return;

    async function loadAdminData() {
      try {
        // Fetch ML analytics
        const analyticsRes = await fetch(
          `http://localhost:8000/ml/summary/${selectedTeacher}`
        );
        const analyticsData = await analyticsRes.json();

        setAnalytics({
          attentive: analyticsData.attentive || 0,
          confused: analyticsData.confused || 0,
          distracted: analyticsData.distracted || 0
        });

        // Fetch feedback
        const fbRes = await fetch(
          `http://localhost:8000/feedback/teacher/${selectedTeacher}`
        );
        const fbData = await fbRes.json();

        setFeedback(fbData.feedback || []);

      } catch (err) {
        console.error("Error loading dashboard data", err);
      }
    }

    loadAdminData();
  }, [selectedTeacher]);

  // Get teacher name for UI
  const teacherName =
    teachers.find((t) => t._id === selectedTeacher)?.name || "";

  return (
    <div className="app-container">
      <div className="main-content">

        {/* Sidebar now receives REAL teachers */}
        <Sidebar
          role="Admin"
          teachers={teachers}
          onSelectTeacher={(id) => setSelectedTeacher(id)}
        />

        <main className="page">
          <h1 style={{ fontSize: "1.25rem", fontWeight: 600 }}>
            Teacher — {teacherName}
          </h1>

          <p style={{ fontSize: "0.85rem", color: "#9ca3af" }}>
            Live analytics & feedback for {teacherName}'s classroom
          </p>

          {/* Stats Row */}
          <div className="cards-grid" style={{ marginTop: 14 }}>
            <StatCard
              title="Attentive Students"
              value={analytics.attentive}
              subtitle="Watching & focused"
            />
            <StatCard
              title="Confused Students"
              value={analytics.confused}
              subtitle="Might need help"
            />
            <StatCard
              title="Distracted Students"
              value={analytics.distracted}
              subtitle="Not looking at screen"
            />
            <StatCard
              title="Total Feedback"
              value={feedback.length}
              subtitle="Recent comments"
            />
          </div>

          {/* Chart */}
          <AttentionChart
            attentive={analytics.attentive}
            confused={analytics.confused}
            distracted={analytics.distracted}
          />

          {/* Feedback Table */}
          <div style={{ marginTop: 20 }}>
            <h2 style={{ fontSize: "1rem", fontWeight: 600 }}>Student Feedback</h2>

            <table className="table" style={{ marginTop: 12 }}>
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
                {feedback.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center", padding: 20 }}>
                      No feedback yet.
                    </td>
                  </tr>
                )}

                {feedback.map((f, index) => (
                  <tr key={f._id}>
                    <td>{index + 1}</td>
                    <td>{f.studentName}</td>
                    <td>{f.text}</td>
                    <td>{f.rating}/5</td>
                    <td>{f.mood}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
