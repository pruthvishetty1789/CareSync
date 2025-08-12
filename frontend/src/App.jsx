import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import DoctorDashboard from "./features/doctor/DoctorDashboard";
import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
function App() {
  return (
    <Router>


      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>} />
        {/* <Route path="/doctor/dashboard" element={<DoctorDashboard />} /> */}
      </Routes>
            {/* ToastContainer should be outside Routes */}
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}

export default App;
