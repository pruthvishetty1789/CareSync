import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";

import authRoutes from "./routes/auth.routes.js";
import patientRoutes from "./routes/patient.routes.js";
import doctorRoutes from "./routes/doctor.routes.js";
import labRoutes from "./routes/lab.routes.js";

dotenv.config();

const app = express();

// ---------- Middleware ----------
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// ---------- Static files (for uploaded reports) ----------
app.use("/uploads", express.static(path.join(process.cwd(), "src/uploads")));

// ---------- Routes ----------
app.use("/api/auth", authRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/doctor", doctorRoutes);
app.use("/api/lab", labRoutes);

// ---------- Health check ----------
app.get("/", (req, res) => {
  res.json({ message: "Server is running ✅" });
});

// ---------- Error handling ----------
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Something went wrong on the server"
  });
});

export default app;
