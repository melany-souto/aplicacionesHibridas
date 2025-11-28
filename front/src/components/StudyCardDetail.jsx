import { useState } from "react";
import { deleteStudyLog } from "../services/studies.service";
import { Link, useNavigate } from "react-router-dom";

export default function StudyCardDetail({ study }) {

    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();

    const handleDelete = () => {
        setSaving(true);

        deleteStudyLog(study._id)
            .then(() => {
                setShowModal(false);
                navigate("/studies"); // vuelve a listado
            })
            .finally(() => setSaving(false));
    };

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow-sm">
                        <div className="card-body">

                            <h2 className="card-title text-indigo">{study.nombre}</h2>
                            <h6 className="card-subtitle text-muted mb-3">{study.especialidad?.nombre}</h6>

                            <p className="card-text">{study.descripcion}</p>

                            <ul className="list-unstyled mt-3">
                                <li><strong>Paciente:</strong> {study.paciente}</li>
                                <li><strong>Fecha:</strong> {new Date(study.fecha_estudio).toLocaleDateString()}</li>
                            </ul>
                            <div className="d-flex justify-content-between">
                                <div>
                                    {/* <a href={study.archivo} target="_blank" className="btn btn-primary mt-3">
                                        Ver archivo
                                    </a> */}

                                    <Link to="/studies" className="btn btn-outline-secondary mt-3 ms-2">
                                        Volver
                                    </Link>
                                </div>

                                <div>
                                    <Link
                                        to={`/studies/${study._id}/edit`}
                                        className="btn btn-outline-secondary mt-3 ms-2"
                                    >
                                        <i className="bi bi-pencil-square"></i> Editar
                                    </Link>

                                    <button
                                        className="btn btn-danger mt-3 ms-2"
                                        onClick={() => setShowModal(true)}
                                    >
                                        <i className="bi bi-trash3"></i> Eliminar estudio
                                    </button>
                                </div>



                            </div>
                        </div>
                    </div>
                </div>

                {/* MODAL */}
                {showModal && (
                    <div className="modal fade show d-block" style={{ background: "rgba(0,0,0,0.4)" }}>
                        <div className="modal-dialog">
                            <div className="modal-content">

                                <div className="modal-header">
                                    <h5 className="modal-title">Confirmar eliminación</h5>
                                    <button className="btn-close" onClick={() => setShowModal(false)}></button>
                                </div>

                                <div className="modal-body">
                                    ¿Seguro que querés eliminar este estudio?
                                </div>

                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                        Cancelar
                                    </button>

                                    <button
                                        className="btn btn-danger"
                                        disabled={saving}
                                        onClick={handleDelete}
                                    >
                                        {saving ? "Eliminando..." : "Eliminar"}
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}