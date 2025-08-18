// src/pages/PatientDashboard.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
 
import DashboardLayout from '../../components/DashboardLayout';
import { patientSidebarItems } from '../../config/sidebarConfig';

import MyReports from "./MyReports";
import Messages from "./Message";
import Appointments from "./Appointments";
import SendReport from "./SendReport"; // <-- Import SendReport

const PatientDashboard = () => {
  return (
    <DashboardLayout sidebarItems={patientSidebarItems}>
      <Routes>
        <Route path="reports" element={<MyReports />} />
        <Route path="messages" element={<Messages />} />
        <Route path="appointments" element={<Appointments />} /> 
        <Route path="sendreport" element={<SendReport />} /> {/* <-- New Route */}
        
        <Route path="*" element={<div>Select an option from the sidebar.</div>} />
      </Routes>
    </DashboardLayout>
  );
};

export default PatientDashboard;
