// src/components/Sidebar.js
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

/*
  Props:
    - role: "Student" | "Teacher" | "Admin"
    - teachers: [{ _id: "...", name: "..."}]
    - onSelectTeacher(id): triggers teacher switch for admin
*/

function Sidebar({ role = "Student", teachers = [], onSelectTeacher = () => {} }) {
  const navigate = useNavigate();

  // Role-based dashboard routes
  const dashboardPath =
    role === "Admin" ? "/admin" :
    role === "Teacher" ? "/teacher" :
    "/student";

  return (
    <aside className="sidebar">
      <div className="sidebar-title">
        {role === "Student"
          ? "Student Panel"
          : role === "Teacher"
          ? "Teacher Panel"
          : "Admin Panel"}
      </div>

      {/* DASHBOARD (role-based) */}
      <NavLink to={dashboardPath} className="sidebar-link">
        📊 Dashboard
      </NavLink>

      {/* ============================
               STUDENT MENU
         ============================ */}
      {role === "Student" && (
        <>
          <NavLink to="/feedback" className="sidebar-link">⭐ Give Feedback</NavLink>
          <NavLink to="/join-class" className="sidebar-link">🎥 Join Class</NavLink>
        </>
      )}

      {/* ============================
               TEACHER MENU
         ============================ */}
      {role === "Teacher" && (
        <>
          <NavLink to="/teacher" className="sidebar-link">📘 My Classes</NavLink>
          <NavLink to="/share-screen" className="sidebar-link">🖥️ Share Screen</NavLink>
        </>
      )}

      {/* ============================
               ADMIN MENU
         ============================ */}
      {role === "Admin" && (
        <>
          <NavLink to="/admin" className="sidebar-link">📈 Institute Analytics</NavLink>

          <div style={{ marginTop: 12, fontSize: 12, color: "#9ca3af" }}>
            Teachers
          </div>

          <div style={{ marginTop: 6 }}>
            {teachers.length === 0 ? (
              <div className="sidebar-link" style={{ color: "#9ca3af" }}>
                No teachers
              </div>
            ) : (
              teachers.map((t) => (
                <div
                  key={t._id}
                  className="sidebar-link"
                  style={{ cursor: "pointer" }}
                  onClick={() => onSelectTeacher(t._id)}
                >
                  👤 {t.name}
                </div>
              ))
            )}
          </div>
        </>
      )}

      {/* ============================
               COMMON LINKS
         ============================ */}
      <NavLink to="/profile" className="sidebar-link">🔧 My Profile</NavLink>
      <div
        className="sidebar-link"
        style={{ cursor: "pointer" }}
        onClick={() => {
          localStorage.removeItem("user");
          navigate("/login");
        }}
      >
        🚪 Logout
      </div>
    </aside>
  );
}

export default Sidebar;
