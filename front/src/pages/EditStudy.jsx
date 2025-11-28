import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import StudyForm from "../components/StudyForm.jsx";
import { getSpecialities } from "../services/specialities.service.js";
import { getStudyById, editPartialStudy } from "../services/studies.service.js";

export default function EditStudy() {
    const { id } = useParams();
    const navigate = useNavigate();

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

    useEffect(() => {
        getStudyById(id)
            .then( study => {
                setNombre(study.nombre);
                setDescripcion(study.descripcion);
                setFecha(study.fecha_estudio);
                setPaciente(study.paciente);
                setSpecialityId(study.especialidad._id);
                setArchivo(study.archivo);
            })
            .catch(err => setError(err.message))
    }, [id]);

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

        editPartialStudy(id, newStudy)
            .then(() => {
                setError("");
                setSuccess("Estudio actualizado correctamente");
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
                mode="edit"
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
                onArchivoChange={(file) => setArchivo(file)}
            />
        </>
    );
}
