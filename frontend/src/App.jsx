import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
 import LabDashboard from './features/lab/LabDashboard.jsx';
import PatientDashboard from './features/patient/PatientDashboard.jsx';
 import DoctorDashboard from './features/doctor/DoctorDashboard.jsx';
// import DashboardLayout from "./components/DashboardLayout.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/lab/*" element={<LabDashboard />} />
        <Route path="/patient/*" element={<PatientDashboard />} />
         <Route path="/doctor/*" element={<DoctorDashboard />} />
        {/* Dashboards */}
        {/* <Route path='/dashboard' element={<DashboardLayout/>} /> 
        {/* <Route path="/patient/*" element={<PatientDashboard />} />
       
       

        {/* 404 Fallback */}
        {/* <Route path="*" element={<h1>404: Page Not Found</h1>} /> */} 
      </Routes>

      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}

export default App;
