import Patient from "../models/patientModel.js";

export const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find({}, "name age email"); // Fetch only required fields
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: "Error fetching patients" });
  }
};
