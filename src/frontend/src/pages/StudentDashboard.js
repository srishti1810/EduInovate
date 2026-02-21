import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

import { fetchMLSummary } from "../api"; // Only valid API

function StudentDashboard() {
  const [loading, setLoading] = useState(true);

  const [summary, setSummary] = useState({
    attentive: 0,
    confused: 0,
    distracted: 0,
  });

  // Temporary static recommendations (until backend AI suggestions route exists)
  const [recommendations, setRecommendations] = useState([
    {
      title: "Revise: Linear Regression Basics",
      reason: "You had lower focus during this topic.",
      action: "Watch 8-minute recap video",
    },
    {
      title: "Practice: Probability Questions",
      reason: "Your confusion level was higher than average.",
      action: "Solve 10 guided problems",
    },
    {
      title: "Review: CNN vs RNN",
      reason: "Your attention dropped during this section.",
      action: "Read summary notes",
    },
  ]);

  // ------------------------------------------------------------
  // Load student's AI summary (based on ML logs)
  // ------------------------------------------------------------
  useEffect(() => {
    async function loadSummary() {
      try {
        const cached = JSON.parse(localStorage.getItem("user"));
        if (!cached) {
          alert("User not logged in");
          return;
        }

        const studentId = cached.userId;

        // Fetch overall ML stats for this student
        const ml = await fetchMLSummary(studentId);

        setSummary({
          attentive: ml.attentive || 0,
          confused: ml.confused || 0,
          distracted: ml.distracted || 0,
        });

      } catch (err) {
        console.error("Error fetching student summary:", err);
      }

      setLoading(false);
    }

    loadSummary();
  }, []);

  return (
    <div className="app-container">
      <div className="main-content">
        <Sidebar role="Student" />

        <main className="page">
          <h1 style={{ fontSize: "1.2rem", fontWeight: 600 }}>
            My Learning Mentor
          </h1>

          <p style={{ fontSize: "0.8rem", color: "#9ca3af", marginTop: "0.25rem" }}>
            AI-powered personalized guidance based on your class attention.
          </p>

          {loading ? (
            <p style={{ marginTop: 20, color: "#9ca3af" }}>Loading your analytics...</p>
          ) : (
            <>
              {/* AI Attention Stats */}
              <div className="cards-grid">
                <StatCard
                  title="Attentive Score"
                  value={`${summary.attentive}%`}
                  subtitle="Try to stay above 75%"
                />
                <StatCard
                  title="Confusion Level"
                  value={`${summary.confused}%`}
                  subtitle="Revise unclear topics"
                />
                <StatCard
                  title="Distraction"
                  value={`${summary.distracted}%`}
                  subtitle="Reduce off-screen activity"
                />
              </div>

              {/* Recommendations */}
              <div className="chart-container" style={{ marginTop: "1.5rem" }}>
                <div style={{ fontSize: "0.95rem", fontWeight: 500 }}>
                  Your Personalized Recommendations
                </div>

                <ul
                  style={{
                    marginTop: "0.8rem",
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.6rem",
                  }}
                >
                  {recommendations.map((item, index) => (
                    <li
                      key={index}
                      style={{
                        padding: "0.7rem",
                        borderRadius: "0.8rem",
                        border: "1px solid #1e293b",
                        background: "#020617",
                      }}
                    >
                      <div style={{ fontSize: "0.9rem", fontWeight: 500 }}>
                        {item.title}
                      </div>

                      <div
                        style={{
                          marginTop: "0.25rem",
                          fontSize: "0.8rem",
                          color: "#9ca3af",
                        }}
                      >
                        {item.reason}
                      </div>

                      <button
                        className="button-outline"
                        style={{ marginTop: "0.55rem", fontSize: "0.8rem" }}
                      >
                        {item.action}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default StudentDashboard;
