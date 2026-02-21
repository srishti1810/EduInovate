import React from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <div className="landing-hero">
        <div>
          <h1 className="landing-title">
            Smart,{" "}
            <span className="landing-gradient">
              AI-powered learning platform 
              </span>{" "}
              for real-time engagement.
              
          </h1>
          <p className="landing-subtitle">
            EduInovateSRIT builds a two-way intelligent feedback system between
            teachers, students and management. It tracks attention, detects
            confusion, analyzes feedback, and gives every student a personal AI
            mentor.
          </p>

          <div className="landing-badges">
            <span className="badge">👀 Live Attention Tracking</span>
            <span className="badge">🧠 Emotion & Confusion Detection</span>
            <span className="badge">📊 Management Analytics</span>
            <span className="badge">🎓 Personalized AI Mentor</span>
          </div>

          <div style={{ marginTop: "1.8rem", display: "flex", gap: "0.75rem" }}>
            <button
              className="button-primary"
              onClick={() => navigate("/login")}
            >
              Get Started
            </button>
            <button
              className="button-outline"
              onClick={() => {
                const el = document.getElementById("how-it-works");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              How it works
            </button>
          </div>
        </div>

        <div>
          <div className="card">
            <div className="card-title">Live Class Snapshot</div>
            <div style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
              • 48 students in class  
              • 34 attentive • 9 confused • 5 distracted
            </div>
            <div
              style={{
                marginTop: "1rem",
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "0.4rem",
                fontSize: "0.7rem",
              }}
            >
              {["Attentive", "Attentive", "Confused", "Distracted", "Attentive", "Confused", "Attentive", "Attentive"].map(
                (state, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "0.4rem 0.3rem",
                      borderRadius: "0.6rem",
                      textAlign: "center",
                      background:
                        state === "Attentive"
                          ? "#064e3b"
                          : state === "Confused"
                          ? "#78350f"
                          : "#4b5563",
                    }}
                  >
                    {state}
                  </div>
                )
              )}
            </div>
          </div>

          <div className="card" style={{ marginTop: "1rem" }}>
            <div className="card-title">Anonymous Student Feedback</div>
            <ul
              style={{
                marginTop: "0.6rem",
                listStyle: "disc",
                paddingLeft: "1.2rem",
                fontSize: "0.8rem",
                color: "#d1d5db",
              }}
            >
              <li>“Explain this topic again, I am still confused.”</li>
              <li>“More examples helped me understand better.”</li>
              <li>“Please share extra practice questions for chapter 3.”</li>
            </ul>
          </div>
        </div>
      </div>

      <div id="how-it-works" style={{ padding: "0 2rem 2.5rem" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "0.75rem" }}>
          How EduInovateSRIT works
        </h2>
        <div className="cards-grid">
          <div className="card">
            <div className="card-title">1. Sense</div>
            <p style={{ marginTop: "0.4rem", fontSize: "0.85rem", color: "#d1d5db" }}>
              AI and computer vision analyze students’ faces, eye movements and
              emotions during live or recorded classes.
            </p>
          </div>
          <div className="card">
            <div className="card-title">2. Understand</div>
            <p style={{ marginTop: "0.4rem", fontSize: "0.85rem", color: "#d1d5db" }}>
              The system detects who is attentive, confused or distracted and
              summarizes it for the teacher in real time.
            </p>
          </div>
          <div className="card">
            <div className="card-title">3. Listen</div>
            <p style={{ marginTop: "0.4rem", fontSize: "0.85rem", color: "#d1d5db" }}>
              Students share anonymous feedback through ratings and short text.
              NLP + sentiment analysis extract key insights.
            </p>
          </div>
          <div className="card">
            <div className="card-title">4. Improve</div>
            <p style={{ marginTop: "0.4rem", fontSize: "0.85rem", color: "#d1d5db" }}>
              Management sees analytics, and each student receives personalized
              content suggestions like “Revise this topic again”.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
