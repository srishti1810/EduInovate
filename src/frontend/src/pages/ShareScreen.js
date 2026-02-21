// src/pages/ShareScreen.js
import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function ShareScreen() {
  const [meetingUrl, setMeetingUrl] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sharing

  useEffect(() => {
    // load existing share if any
    try {
      const raw = localStorage.getItem("edu_current_share");
      if (raw) {
        const obj = JSON.parse(raw);
        if (obj && obj.meetingUrl) {
          setMeetingUrl(obj.meetingUrl);
          setStatus("sharing");
        }
      }
    } catch (e) {}
  }, []);

  function startShare() {
    if (!meetingUrl) {
      alert("Please paste a meeting URL (Google Meet / Zoom / Jitsi / any meeting link).");
      return;
    }
    const payload = {
      meetingUrl,
      teacher: "You",
      startedAt: Date.now(),
    };
    localStorage.setItem("edu_current_share", JSON.stringify(payload));
    // notify other tabs (storage event fires in other windows; dispatch custom event for same window)
    window.dispatchEvent(new Event("eduShareUpdated"));
    setStatus("sharing");
  }

  function stopShare() {
    localStorage.removeItem("edu_current_share");
    window.dispatchEvent(new Event("eduShareUpdated"));
    setStatus("idle");
    setMeetingUrl("");
  }

  function openMeetingInNewTab() {
    if (!meetingUrl) return alert("Meeting URL is empty");
    window.open(meetingUrl, "_blank");
  }

  return (
    <div className="app-container">
      <div className="main-content">
        <Sidebar role="Teacher" />
        <main className="page">
          <h2 style={{ fontSize: 20, fontWeight: 600 }}>Share Screen / Start Meeting</h2>
          <p style={{ color: "#9ca3af" }}>Paste the meeting URL (Google Meet / Zoom / Jitsi) or your class meeting link and click Start Sharing.</p>

          <input
            className="input"
            placeholder="https://meet.google.com/..."
            value={meetingUrl}
            onChange={(e) => setMeetingUrl(e.target.value)}
            style={{ marginTop: 12, width: "100%", maxWidth: 640 }}
          />

          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <button className="button-primary" onClick={startShare} disabled={status === "sharing"}>
              Start Sharing
            </button>
            <button className="button-outline" onClick={openMeetingInNewTab} disabled={!meetingUrl}>
              Open Meeting
            </button>
            <button className="button-outline" onClick={stopShare} disabled={status !== "sharing"}>
              Stop Sharing
            </button>
          </div>

          <div style={{ marginTop: 16, color: "#9ca3af" }}>
            Status: <b>{status}</b>
          </div>

          <div style={{ marginTop: 18, fontSize: 13, color: "#9ca3af" }}>
            Note: This simple implementation stores the meeting link in localStorage so students can open it from Join Class. For a true live streamed screen (teacher → students inside the app) you'll need a streaming solution (WebRTC or server relay). I can add that next if you want.
          </div>
        </main>
      </div>
    </div>
  );
}

export default ShareScreen;
