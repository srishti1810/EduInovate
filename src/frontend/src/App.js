// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import JoinClass from "./pages/JoinClass";
import Feedback from "./pages/Feedback";
import LiveWindow from "./pages/LiveWindow";  
import ShareScreen from "./pages/ShareScreen";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/share-screen" element={<ShareScreen />} /> 

        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/join-class" element={<JoinClass />} />
        <Route path="/feedback" element={<Feedback />} />

        <Route path="/live-window" element={<LiveWindow />} /> {/* new popup page */}
        <Route path="/teacher/live-class" element={<TeacherDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
