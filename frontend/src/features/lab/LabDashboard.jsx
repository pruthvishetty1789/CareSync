// src/pages/LabDashboard.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import { labSidebarItems } from '../../config/sidebarConfig';

import UploadReport from "./UploadReport";
import MyTasks from "./MyTask";
import PatientList from "./PatientList";

const LabDashboard = () => {
  return (
    <DashboardLayout sidebarItems={labSidebarItems}>
      <Routes>
        <Route path="upload" element={<UploadReport />} />
        <Route path="tasks" element={<MyTasks />} />
        <Route path="patients" element={<PatientList />} />
        <Route path="*" element={<div>Select an option from the sidebar.</div>} />
      </Routes>
    </DashboardLayout>
  );
};

export default LabDashboard;
