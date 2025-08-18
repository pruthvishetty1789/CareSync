import express from "express";
import { addPrescription, getPrescriptions } from "../controllers/prescriptionController.js";

const router = express.Router();

// GET all prescriptions
router.get("/", getPrescriptions);

// POST a new prescription
router.post("/", addPrescription);

export default router;
