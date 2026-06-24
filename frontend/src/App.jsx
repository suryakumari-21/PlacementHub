import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DSA from "./pages/DSA";
import OA from "./pages/OA";
import Interview from "./pages/Interview";
import Applications from "./pages/Applications";
import ResumeTracker from "./pages/ResumeTracker";
import AICoach from "./pages/AICoach";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/dsa" element={<ProtectedRoute><DSA /></ProtectedRoute>} />
        <Route path="/oa" element={<ProtectedRoute><OA /></ProtectedRoute>} />
        <Route path="/interview" element={<ProtectedRoute><Interview /></ProtectedRoute>} />
        <Route path="/applications" element={<ProtectedRoute><Applications /></ProtectedRoute>} />
        <Route path="/resumes" element={<ProtectedRoute><ResumeTracker /></ProtectedRoute>} />
        <Route path="/ai-coach" element={<ProtectedRoute><AICoach /></ProtectedRoute>} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;