import { useState, useEffect } from "react";
import StudyForm from "../components/StudyForm.jsx";
import { getSpecialities } from "../services/specialities.service.js";
import { createStudy } from "../services/studies.service.js";

export default function CreateStudy() {

    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [fecha, setFecha] = useState("");
    const [paciente, setPaciente] = useState("");
    const [specialityId, setSpecialityId] = useState("");
    const [archivo, setArchivo] = useState("");
    
    const [specialities, setSpecialities] = useState([]);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        getSpecialities()
            .then(res => setSpecialities(res))
            .catch(err => setError(err.message));
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        const newStudy = {
            nombre,
            descripcion,
            fecha_estudio: fecha,
            paciente,
            specialityId,
            archivo
        };

        createStudy(newStudy)
            .then((study) => {
                setError("");
                setSuccess("Estudio creado correctamente");
            })
            .catch(err => {
                setSuccess("");
                setError(err.message);
            });
    };

    return (
        <>
            {success && (
                <div className="alert alert-success text-center">
                    {success}
                </div>
            )}

            {error && (
                <div className="alert alert-danger text-center">
                    {error}
                </div>
            )}

            <StudyForm
                mode="create"
                nombre={nombre}
                descripcion={descripcion}
                fecha={fecha}
                paciente={paciente}
                specialityId={specialityId}
                specialities={specialities}
                error={error}
                archivo={archivo} 
                onSubmit={handleSubmit}
                onNombreChange={(e) => setNombre(e.target.value)}
                onDescripcionChange={(e) => setDescripcion(e.target.value)}
                onFechaChange={(e) => setFecha(e.target.value)}
                onPacienteChange={(e) => setPaciente(e.target.value)}
                onSpecialityChange={(e) => setSpecialityId(e.target.value)}
                onArchivoChange={(e) => setArchivo(e)}
            />
        </>
    );
}
