// Backend base URL
const BASE_URL = "http://127.0.0.1:8000";

// ---------------- AUTH ----------------
export async function loginUser(email, password) {
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  return await res.json();
}

// ---------------- USERS ----------------
export async function getTeachers() {
  const res = await fetch(`${BASE_URL}/users/teachers`);
  return await res.json();
}

// ---------------- CLASSES ----------------
export async function getTeacherClasses(teacherId) {
  const res = await fetch(`${BASE_URL}/classes/teacher/${teacherId}`);
  return await res.json();
}

export async function getStudentClasses(studentId) {
  const res = await fetch(`${BASE_URL}/classes/student/${studentId}`);
  return await res.json();
}

export async function joinClassAPI(studentId, classCode) {
  const res = await fetch(`${BASE_URL}/classes/join`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentId, classCode })
  });
  return await res.json();
}

// ---------------- FEEDBACK ----------------
export async function sendFeedback(data) {
  const res = await fetch(`${BASE_URL}/feedback/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return await res.json();
}

export async function getTeacherFeedback(teacherId) {
  const res = await fetch(`${BASE_URL}/feedback/teacher/${teacherId}`);
  return await res.json();
}

// ---------------- MACHINE LEARNING ----------------
export async function fetchMLSummary(teacherId) {
  const res = await fetch(`${BASE_URL}/ml/summary/${teacherId}`);
  return await res.json();
}

export async function sendMLRecord(data) {
  const res = await fetch(`${BASE_URL}/ml/log`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return await res.json();
}

// ---------------- ADMIN ----------------
export async function fetchAdminAnalytics() {
  const res = await fetch(`${BASE_URL}/admin/analytics`);
  return await res.json();
}
