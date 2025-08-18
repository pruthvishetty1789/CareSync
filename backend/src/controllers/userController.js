// src/controllers/userController.js
import User from "../models/User.js";
import Report from "../models/Report.js"; // Make sure this exists

// 1️⃣ Get all patients (for Lab)
export const getAllPatients = async (req, res) => {
  try {
    const patients = await User.find({ role: "patient" }).select("_id name email");
    res.json(Array.isArray(patients) ? patients : []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch patients" });
  }
};

// 2️⃣ Get all doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" }).select("_id name email");
    res.json(Array.isArray(doctors) ? doctors : []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch doctors" });
  }
};

export const getPatientsWithReports = async (req, res) => {
  try {
    // Get unique patientIds from Report collection
    const patientIds = await Report.distinct("patientId");

    if (!patientIds || patientIds.length === 0) {
      return res.json([]); // No patients found
    }

    // Find patients with those IDs
    const patients = await User.find({ _id: { $in: patientIds } })
                               .select("_id name email");

    res.json(patients);
  } catch (err) {
    console.error("Error fetching patients with reports:", err);
    res.status(500).json({ error: "Failed to fetch patients with reports" });
  }
};