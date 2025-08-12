import React, { useState } from "react";
import { createPrescription } from "../../services/prescriptionService";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

export default function SendPrescription() {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    medications: "",
    notes: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createPrescription(patientId, formData);
      toast.success("Prescription sent");
      navigate("/doctor/dashboard");
    } catch (err) {
      toast.error(
  err?.response?.data?.message || 
  err?.message || 
  "Failed to send prescription"
);
    }
  };

  return (
    <div>
      <h2>Send Prescription</h2>
      <form onSubmit={handleSubmit}>
        <textarea placeholder="Medications (comma separated)" value={formData.medications} onChange={(e) => setFormData({ ...formData, medications: e.target.value })} />
        <textarea placeholder="Additional Notes" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
