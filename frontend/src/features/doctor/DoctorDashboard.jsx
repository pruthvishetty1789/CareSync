// src/pages/DoctorDashboard.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import { doctorSidebarItems } from '../../config/sidebarConfig';

import ReceivedReports from "./ReceivedReports";
import MyPatients from "./MyPatients";
import Prescriptions from "./Prescriptions";

const DoctorDashboard = () => {
  const doctor = JSON.parse(localStorage.getItem("user")); // Logged-in doctor

  if (!doctor) {
    return <p>Loading doctor info...</p>;
  }

  return (
    <DashboardLayout sidebarItems={doctorSidebarItems}>
      <Routes>
        <Route path="reports" element={<ReceivedReports />} />
        <Route path="patients" element={<MyPatients />} />
        <Route path="prescriptions" element={<Prescriptions doctorId={doctor._id} />} />
        <Route path="*" element={<div>Select an option from the sidebar.</div>} />
      </Routes>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
