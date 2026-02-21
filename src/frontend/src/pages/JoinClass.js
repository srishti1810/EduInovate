import React, { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import AutoDetect from "../components/AutoDetect";

import { getStudentClasses, joinClassAPI } from "../api";

function JoinClass() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [joined, setJoined] = useState(false);
  const [teacherShare, setTeacherShare] = useState(null);

  const popupRef = useRef(null);

  // ---------------------------------------------------
  // Load student classes from backend
  // ---------------------------------------------------
  useEffect(() => {
    async function loadClasses() {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user) {
          alert("Not logged in!");
          return;
        }

        const result = await getStudentClasses(user.userId);
        setClasses(result.classes || []);
      } catch (err) {
        console.error("Error fetching classes:", err);
      }
    }

    loadClasses();
  }, []);

  // ---------------------------------------------------
  // Listen for teacher screen-share updates
  // ---------------------------------------------------
  useEffect(() => {
    function readShare() {
      try {
        const raw = localStorage.getItem("edu_current_share");
        if (raw) setTeacherShare(JSON.parse(raw));
        else setTeacherShare(null);
      } catch (e) {
        setTeacherShare(null);
      }
    }

    readShare();
    window.addEventListener("storage", readShare);
    window.addEventListener("eduShareUpdated", readShare);

    return () => {
      window.removeEventListener("storage", readShare);
      window.removeEventListener("eduShareUpdated", readShare);
    };
  }, []);

  // ---------------------------------------------------
  // JOIN CLASS — Opens camera popup + backend join request
  // ---------------------------------------------------
  const handleJoin = async () => {
    if (!selectedClass) return;

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("Not logged in!");

    // Add student to class in backend
    const joinRes = await joinClassAPI(user.userId, selectedClass);
    if (joinRes.status !== "joined") {
      return alert("Failed to join class");
    }

    // Open camera popup
    const popupUrl =
      window.location.origin +
      `/live-window?classId=${encodeURIComponent(selectedClass)}`;

    const features =
      "popup=yes,toolbar=no,location=no,status=no,menubar=no,width=900,height=700";

    const newWin = window.open(popupUrl, `LiveClass-${selectedClass}`, features);

    if (!newWin) {
      alert("Popup blocked — please enable popups to join live class.");
      return;
    }

    popupRef.current = newWin;
    setJoined(true);
  };

  // ---------------------------------------------------
  // LEAVE CLASS
  // ---------------------------------------------------
  const handleLeave = () => {
    if (popupRef.current && !popupRef.current.closed) {
      popupRef.current.close();
    }
    setJoined(false);
    setSelectedClass("");
  };

  return (
    <div className="app-container">
      <div className="main-content">
        <Sidebar role="Student" />

        <main className="page">
          {/* BEFORE JOINING */}
          {!joined ? (
            <>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 600 }}>
                Join Live Class
              </h2>

              <p
                style={{
                  marginTop: "0.4rem",
                  fontSize: "0.85rem",
                  color: "#9ca3af",
                }}
              >
                Select a class to join the ongoing live session.
              </p>

              {/* Class Dropdown */}
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="input"
                style={{ marginTop: "1rem", maxWidth: "350px" }}
              >
                <option value="">Select a class</option>
                {classes.map((cls) => (
                  <option key={cls._id} value={cls._id}>
                    {cls.className} — {cls.subject} ({cls.year})
                  </option>
                ))}
              </select>

              <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                <button
                  className="button-primary"
                  onClick={handleJoin}
                  disabled={!selectedClass}
                >
                  Join Class
                </button>

                <button
                  className="button-outline"
                  onClick={() => setSelectedClass("")}
                >
                  Cancel
                </button>
              </div>

              {/* Teacher screen-share notification */}
              {teacherShare?.meetingUrl && (
                <div
                  style={{
                    marginTop: 16,
                    padding: 12,
                    borderRadius: 8,
                    border: "1px solid #1e293b",
                    background: "#020617",
                  }}
                >
                  <div style={{ fontSize: 14, fontWeight: 600 }}>
                    Teacher is sharing a meeting link
                  </div>
                  <div style={{ marginTop: 6, color: "#9ca3af" }}>
                    Join the teacher’s shared screen:
                  </div>

                  <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                    <a
                      href={teacherShare.meetingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="button-primary"
                    >
                      Join Shared Screen
                    </a>
                    <button
                      className="button-outline"
                      onClick={() =>
                        window.open(teacherShare.meetingUrl, "_blank")
                      }
                    >
                      Open in new tab
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* AFTER JOINING */}
              <h2 style={{ fontSize: "1.3rem", fontWeight: 600 }}>
                Live Class
              </h2>

              <div style={{ marginTop: 12 }}>
                <AutoDetect
                  classId={selectedClass}
                  sendFrames={false}
                  uploadIntervalMs={2000}
                />
              </div>

              <div style={{ marginTop: 12 }}>
                <button className="button-outline" onClick={handleLeave}>
                  Leave Class
                </button>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default JoinClass;
