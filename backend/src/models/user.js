import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number }, // ✅ Added so lab can see patient age
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["doctor", "lab", "patient"], required: true }
});

export default mongoose.models.User || mongoose.model("User", userSchema);
