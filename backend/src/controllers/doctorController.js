import Report from "../models/Report.js";
import User from "../models/User.js";

import Prescription from "../models/Prescription.js";
// Get all reports sent to the logged-in doctor
export const getReceivedReports = async (req, res) => {
  try {
    const doctorId = req.user.id;

    const reports = await Report.find({ doctorId })
      .populate("patientId", "name email") // Get patient info
      .sort({ createdAt: -1 });

    res.json(reports);
  } catch (err) {
    console.error("Error fetching reports:", err);
    res.status(500).json({ message: "Error fetching reports" });
  }
};

// Get all unique patients who have sent reports to the logged-in doctor
export const getPatientList = async (req, res) => {
  try {
    const doctorId = req.user.id;

    // Find unique patient IDs
    const patientIds = await Report.distinct("patientId", { doctorId });

    // Fetch patient details
    const patients = await User.find({ _id: { $in: patientIds } }).select("name email");

    res.json(patients);
  } catch (err) {
    console.error("Error fetching patients:", err);
    res.status(500).json({ message: "Error fetching patients" });
  }
};



// Add prescription (Doctor → Patient)
export const addPrescription = async (req, res) => {
  try {
    const doctorId = req.user.id; // from auth middleware
    const { patientId, patientName, medicine, dosage } = req.body;

    if (!patientId || !medicine || !dosage) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const prescription = new Prescription({
      doctorId,
      patientId,
      patientName,
      medicine,
      dosage,
    });

    await prescription.save();
    res.status(201).json({ message: "Prescription added successfully", prescription });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get prescriptions for doctor
export const getDoctorPrescriptions = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const prescriptions = await Prescription.find({ doctorId }).sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get prescriptions for patient
export const getPatientPrescriptions = async (req, res) => {
  try {
    const patientId = req.user.id;
    const prescriptions = await Prescription.find({ patientId }).sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
