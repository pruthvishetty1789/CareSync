// src/routes/userRoutes.js
import express from "express";
import { getAllPatients, getDoctors, getPatientsWithReports } from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Route for lab: fetch all patients
router.get("/patients", getAllPatients);

// Route for doctor: fetch only patients who have submitted reports
router.get("/patients-with-reports", getPatientsWithReports);

// Route for doctors
router.get("/doctors", protect, getDoctors);

export default router;
