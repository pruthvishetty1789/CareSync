import Prescription from "../models/Prescription.js";

// GET all prescriptions
export const getPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find();
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching prescriptions", error });
  }
};

// POST a new prescription
export const addPrescription = async (req, res) => {
  try {
    const { doctorId, patientId, medication, dosage, instructions } = req.body;

    const prescription = new Prescription({
      doctor: doctorId,
      patient: patientId,
      medication,
      dosage,
      instructions,
    });

    const saved = await prescription.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: "Error adding prescription", error });
  }
};
