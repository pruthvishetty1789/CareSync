// controllers/reportController.js
import Report from "../models/Report.js";

// Lab technician uploads report for a patient
export const uploadReport = async (req, res) => {
  try {
    const { patientId, title } = req.body;

    if (!patientId) {
      return res.status(400).json({ message: "Patient ID is required" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const newReport = new Report({
      patientId,
      title: title || "Lab Report",
      fileUrl: `/uploads/${req.file.filename}`, // includes extension
    });

    await newReport.save();
    res.status(201).json({
      message: "Report uploaded successfully",
      report: newReport,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ message: "Error uploading report" });
  }
};

// Patient views their own reports
export const getMyReports = async (req, res) => {
  try {
    const patientId = req.user.id; // set by auth middleware
    const reports = await Report.find({ patientId }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    console.error("Fetch reports error:", error);
    res.status(500).json({ message: "Error fetching reports" });
  }
};

// Patient sends report to a doctor
export const sendReportToDoctor = async (req, res) => {
  try {
    const { doctorId, title } = req.body;

    if (!doctorId) {
      return res.status(400).json({ message: "Doctor ID is required" });
    }
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const newReport = new Report({
      patientId: req.user.id, // Patient sending report
      doctorId,
      title: title || "Patient Report",
      fileUrl: `/uploads/${req.file.filename}`,
    });

    await newReport.save();

    res.status(201).json({
      message: "Report sent to doctor successfully",
      report: newReport,
    });
  } catch (error) {
    console.error("Send report error:", error);
    res.status(500).json({ message: "Error sending report" });
  }
};


 export const getReportsForDoctor = async (req, res) => {
  try {
    const doctorId = req.user.id; // ✅ from authMiddleware

    const reports = await Report.find({ doctorId })
      .populate("patientId", "name email") // Get patient info
      .sort({ createdAt: -1 });

    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};