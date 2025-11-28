import { useState } from "react";
import { saveSpeciality } from "../services/specialities.service.js";

export default function CreateSpeciality() {

    const [nombre, setNombre] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newSpeciality = { nombre };

        saveSpeciality(newSpeciality)
            .then(() => {
                setSuccess("Especialidad creada correctamente");
                setError("");
                setNombre("");
            })
            .catch(err => {
                setSuccess("");
                setError(err.message || "Error al crear la especialidad");
            });
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4">

            <div className="mb-3">
                <label className="form-label">Nombre de especialidad</label>
                <input 
                    type="text"
                    className="form-control"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />
            </div>

            {error && <p className="text-danger">{error}</p>}
            {success && <p className="text-success">{success}</p>}

            <button type="submit" className="btn btn-primary">
                Guardar
            </button>
        </form>
    );
}