import React from "react";

function AttentionChart() {
  // Dummy percentages (backend se baad mein real data aayega)
  const data = [
    { label: "Attentive", value: 60 },
    { label: "Confused", value: 18 },
    { label: "Distracted", value: 12 },
    { label: "Sleepy", value: 10 }   // 👈 Sleepy added
  ];

  const colors = {
    Attentive: "#34d399",
    Confused: "#fbbf24",
    Distracted: "#ef4444",
    Sleepy: "#60a5fa",       // 👈 Blue color for sleepy
  };

  return (
    <div className="chart-container">
      <div style={{ fontSize: "0.95rem", fontWeight: 500 }}>Live Attention Overview</div>
      <div style={{ fontSize: "0.75rem", color: "#9ca3af", marginTop: "0.25rem" }}>
        Based on AI analysis of facial expressions, eye movements, and emotions.
      </div>

      <div className="chart-bars">
        {data.map((item) => (
          <div
            key={item.label}
            className="chart-bar"
            style={{
              height: `${item.value * 1.2}px`,
              backgroundColor: colors[item.label],  // 👈 Dynamic color
            }}
          >
            <span style={{ marginBottom: "0.25rem" }}>{item.value}%</span>
          </div>
        ))}
      </div>

      <div className="chart-labels">
        {data.map((item) => (
          <span key={item.label}>{item.label}</span>
        ))}
      </div>
    </div>
  );
}

export default AttentionChart;
