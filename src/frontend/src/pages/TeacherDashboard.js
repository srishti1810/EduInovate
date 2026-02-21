import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { getTeacherClasses } from "../api"; // <-- backend API

function TeacherDashboard() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  // ----------------------------------------------------------
  // Load Teacher Classes from Backend
  // ----------------------------------------------------------
  useEffect(() => {
    async function loadClasses() {
      try {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
          alert("You are not logged in!");
          return;
        }

        const teacherId = user.userId;

        const result = await getTeacherClasses(teacherId);

        setClasses(result.classes || []);
      } catch (err) {
        console.error("Error loading teacher classes:", err);
      }

      setLoading(false);
    }

    loadClasses();
  }, []);

  return (
    <div className="app-container">
      <div className="main-content">

        {/* Teacher Sidebar */}
        <Sidebar role="Teacher" />

        <main className="page">
          <h1 style={{ fontSize: "1.2rem", fontWeight: 600 }}>My Classes</h1>
          <p style={{ fontSize: "0.8rem", color: "#9ca3af", marginTop: "0.25rem" }}>
            List of all classes assigned to you.
          </p>

          {loading && (
            <p style={{ marginTop: 20, fontSize: "1rem", color: "#6b7280" }}>
              Loading classes...
            </p>
          )}

          {!loading && (
            <div className="chart-container" style={{ marginTop: "1.2rem" }}>
              <div style={{ fontSize: "0.95rem", fontWeight: 500 }}>Classes Overview</div>

              <table className="table" style={{ marginTop: 12 }}>
                <thead>
                  <tr>
                    <th>Class</th>
                    <th>Subject</th>
                    <th>Year</th>
                  </tr>
                </thead>

                <tbody>
                  {classes.length === 0 && (
                    <tr>
                      <td colSpan="3" style={{ textAlign: "center", padding: 20 }}>
                        No classes found.
                      </td>
                    </tr>
                  )}

                  {classes.map((cls) => (
                    <tr key={cls._id}>
                      <td>{cls.className}</td>
                      <td>{cls.subject}</td>
                      <td>{cls.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Action buttons */}
          <div style={{ marginTop: "1rem", display: "flex", gap: "0.6rem" }}>
            <button className="button-outline">Export Class List</button>
            <button className="button-outline">Show Class Roster</button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default TeacherDashboard;
