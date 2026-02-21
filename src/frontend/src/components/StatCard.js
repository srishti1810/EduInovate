import React from "react";

function StatCard({ title, value, subtitle }) {
  return (
    <div className="card">
      <div className="card-title">{title}</div>
      <div className="card-value">{value}</div>
      {subtitle && (
        <div style={{ marginTop: "0.25rem", fontSize: "0.75rem", color: "#9ca3af" }}>
          {subtitle}
        </div>
      )}
    </div>
  );
}

export default StatCard;
