import { useState } from "react";
import MedicalCenterForm from "../components/MedicalCenterForm.jsx";
import { saveMedicalCenter } from "../services/MedicalCenters.service.js";

export default function CreateMedicalCenter() {
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (formData) => {
    saveMedicalCenter(formData)
      .then(() => {
        setError("");
        setSuccess("Centro médico creado correctamente");
      })
      .catch((err) => {
        setSuccess("");
        setError(err.message);
      });
  };

  return (
    <>
      {success && <div className="alert alert-success text-center">{success}</div>}
      {error && <div className="alert alert-danger text-center">{error}</div>}

      <MedicalCenterForm onSubmit={handleSubmit} />
    </>
  );
}