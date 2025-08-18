import Patient from "../models/Patient.js";

export const getPatients = async (req, res) => {
  try {
    const labId = req.user.id; // From auth middleware
    const patients = await Patient.find({ labId });
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: "Error fetching patients" });
  }
};
