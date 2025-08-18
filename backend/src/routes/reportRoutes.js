import express from "express";
import {
  uploadReport,
  getMyReports,
  sendReportToDoctor,
  getReportsForDoctor,
} from "../controllers/reportController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

/**
 * @route   POST /api/reports/upload
 * @desc    Lab technician uploads report for a patient
 * @access  Private (Lab Technician)
 */
router.post(
  "/upload",
  protect,
  authorizeRoles("labtech"),
  upload.single("file"),
  uploadReport
);

/**
 * @route   GET /api/reports/mine
 * @desc    Patient gets their own reports
 * @access  Private (Patient)
 */
router.get("/mine", protect, authorizeRoles("patient"), getMyReports);

/**
 * @route   POST /api/reports/sendToDoctor
 * @desc    Patient sends a report to a doctor
 * @access  Private (Patient)
 */
router.post(
  "/sendToDoctor",
  protect,
  authorizeRoles("patient"),
  upload.single("file"),
  sendReportToDoctor
);

/**
 * @route   GET /api/reports/doctor
 * @desc    Doctor gets all received reports from patients
 * @access  Private (Doctor)
 */
router.get("/doctor", protect, authorizeRoles("doctor"), getReportsForDoctor);

export default router;
