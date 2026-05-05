import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import AdminLogin from "./components/AdminLogin";
import UserLogin from "./components/UserLogin";
import Registration from "./components/Registration";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import MedicineView from "./components/MedicineView";
import Request from "./components/Request";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/user-dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
        <Route path="/medicine-view" element={<ProtectedRoute><MedicineView /></ProtectedRoute>} />
        <Route path="/request" element={<Request />} />
      </Routes>
    </Router>
  );
}

export default App;
