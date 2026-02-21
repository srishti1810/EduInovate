// src/pages/LiveWindow.js
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import AutoDetect from "../components/AutoDetect";
import { uploadFramePrediction } from "../api"; // <-- ML API call

function LiveWindow() {
  const [searchParams] = useSearchParams();
  const subject = searchParams.get("subject") || "Class";
  const classId = searchParams.get("classId") || "local";

  const [studentId, setStudentId] = useState(null);

  // -----------------------------------------------
  // Load logged-in student ID
  // -----------------------------------------------
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?.userId) {
      setStudentId(user.userId);
    } else {
      alert("Not logged in! ML tracking disabled.");
    }
  }, []);

  // -----------------------------------------------
  // Page title for popup
  // -----------------------------------------------
  useEffect(() => {
    document.title = `${subject} — Live Class`;
  }, [subject]);

  // -----------------------------------------------
  // Function to send ML prediction frame to backend
  // -----------------------------------------------
  const handleMLResult = async (label, confidence) => {
    if (!studentId) return;

    const payload = {
      studentId,
      classId,
      label,
      confidence,
      timestamp: Date.now()
    };

    try {
      await uploadFramePrediction(payload); // API call (POST /ml/collect-frame)
    } catch (err) {
      console.error("Failed to upload ML prediction", err);
    }
  };

  return (
    <div
      style={{
        padding: 18,
        background: "#061125",
        minHeight: "100vh",
        color: "#e5e7eb",
      }}
    >
      <h2 style={{ marginBottom: 6 }}>{subject} — Live Class</h2>
      <div style={{ marginBottom: 8, color: "#9ca3af" }}>
        Class ID: {classId} <br />
        Student: {studentId ? studentId : "Not logged in"}
      </div>

      {/* AutoDetect: camera capture + ML predictions */}
      <AutoDetect
        classId={classId}
        sendFrames={true}                 // enable ML sending
        uploadIntervalMs={2000}           // send every 2 seconds
        onPrediction={handleMLResult}     // ML callback
      />

      <div
        style={{
          marginTop: 12,
          color: "#9ca3af",
          fontSize: 13,
        }}
      >
        When you finish, simply close this window or click Leave in the main tab.
      </div>
    </div>
  );
}

export default LiveWindow;
