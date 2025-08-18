import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  patientId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  doctorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  }, // Optional for lab uploads, required for doctor-specific uploads
  title: { 
    type: String, 
    required: true 
  },
  notes: { 
    type: String 
  },
  fileUrl: { 
    type: String, 
    required: true 
  },
  uploadedAt: { 
    type: Date, 
    default: Date.now 
  }
});

export default mongoose.model("Report", reportSchema);
