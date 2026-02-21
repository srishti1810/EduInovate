// =========================================================
// 🔗 Backend Base URL
// =========================================================
const BASE_URL = "http://localhost:8000";


// =========================================================
// 🟦 AUTH APIs
// =========================================================

// Login user (backend detects role automatically)
export async function loginUser(email, password) {
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  return await res.json();
}


// =========================================================
// 🟨 USER APIs
// =========================================================

// Get list of all registered teachers
export async function getTeachers() {
  const res = await fetch(`${BASE_URL}/users/teachers`);
  return await res.json();
}


// =========================================================
// 🟩 CLASS APIs
// =========================================================

// Get all classes taught by a teacher
export async function getTeacherClasses(teacherId) {
  const res = await fetch(`${BASE_URL}/classes/teacher/${teacherId}`);
  return await res.json();
}

// Get all classes joined by a student
export async function getStudentClasses(studentId) {
  const res = await fetch(`${BASE_URL}/classes/student/${studentId}`);
  return await res.json();
}

// Student joins a class using class code
export async function joinClassAPI(studentId, classCode) {
  const res = await fetch(`${BASE_URL}/classes/join`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentId, classCode })
  });

  return await res.json();
}


// =========================================================
// 🟥 FEEDBACK APIs
// =========================================================

// Submit feedback to backend
export async function sendFeedback(data) {
  const res = await fetch(`${BASE_URL}/feedback/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return await res.json();
}

// Fetch feedback for a specific teacher
export async function getTeacherFeedback(teacherId) {
  const res = await fetch(`${BASE_URL}/feedback/teacher/${teacherId}`);
  return await res.json();
}


// =========================================================
// 🧠 AI / ML APIs
// =========================================================

// Get ML summary (used by Admin + Teacher dashboard)
export async function fetchMLSummary(targetId) {
  const res = await fetch(`${BASE_URL}/ml/summary/${targetId}`);
  return await res.json();
}

// Log ML frame prediction (attention, distracted, etc.)
export async function uploadFramePrediction(data) {
  const res = await fetch(`${BASE_URL}/ml/collect-frame`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  return await res.json();
}


// =========================================================
// 📊 ADMIN ANALYTICS APIs
// =========================================================

// Platform-wide analytics for admin
export async function fetchAdminAnalytics() {
  const res = await fetch(`${BASE_URL}/admin/analytics`);
  return await res.json();
}
