import api from "./api"; // your pre-configured Axios instance

// Doctor: get all reports assigned to them
export const getDoctorReports = async () => {
  const res = await api.get("/doctor/reports");
  return res.data;
};

// Doctor: review a specific report
export const getReportById = async (reportId) => {
  const res = await api.get(`/doctor/reports/${reportId}`);
  return res.data;
};

// Patient: view all their reports
export const getPatientReports = async () => {
  const res = await api.get("/patient/reports");
  return res.data;
};

// Patient: send report to doctor
export const sendReportToDoctor = async (reportId, doctorId) => {
  const res = await api.post(`/patient/send-report`, { reportId, doctorId });
  return res.data;
};

// Lab: upload a report
export const uploadReport = async (formData) => {
  const res = await api.post("/lab/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

