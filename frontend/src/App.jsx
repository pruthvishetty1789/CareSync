import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DashboardLayout from './components/DashboardLayout.jsx'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LabDashboard from './features/lab/LabDashboard.jsx';
import PatientDashboard from './features/patient/PatientDashboard.jsx';
import DoctorDashboard from './features/doctor/DoctorDashboard.jsx';
function App() {
  const [count, setCount] = useState(0)

  
  return (
    <>
        <Router>
      <Routes>
        {/* Redirect root to patient dashboard or any default */}
        <Route path="/" element={<Navigate to="/patient" replace />} />

        <Route path="/patient/*" element={<PatientDashboard />} />
        <Route path="/doctor/*" element={<DoctorDashboard />} />
        <Route path="/lab/*" element={<LabDashboard />} />

        {/* Add a catch-all route for 404 */}
        <Route path="*" element={<h1>404: Page Not Found</h1>} />
      </Routes>
    </Router>
    </>
  )
}

export default App
/* Container */
 