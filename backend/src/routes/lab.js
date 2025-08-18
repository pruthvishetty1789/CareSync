import express from "express";
import { getPatients } from "../controllers/labController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/patients", protect, getPatients);

export default router;
