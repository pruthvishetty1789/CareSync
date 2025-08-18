import express from "express";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";
import { getReceivedReports, getPatientList, addPrescription,
  getDoctorPrescriptions,
  getPatientPrescriptions, } from "../controllers/doctorController.js";

const router = express.Router();

router.get("/reports", protect, authorizeRoles("doctor"), getReceivedReports);
router.get("/patients", protect, authorizeRoles("doctor"), getPatientList);

router.post("/prescriptions", protect, authorizeRoles("doctor"), addPrescription);

// Doctor gets all prescriptions they have given
router.get("/prescriptions", protect, authorizeRoles("doctor"), getDoctorPrescriptions);

// Patient gets their prescriptions
router.get("/patient-prescriptions", protect, authorizeRoles("patient"), getPatientPrescriptions);

export default router;
