import { Link } from "react-router-dom";

import { useMedicalCenters } from "../hooks/useMedicalCenters"

export default function MedicalCenterList() {
    const { medicalCenters, error, loading } = useMedicalCenters()

    if (loading) return <p>Cargando...</p>
    if (error) return <div>{error}</div>;

    return (
    <div>
        <h2 className="text-indigo mb-3">Listado de instituciones</h2>

        <Link to="/medicalCenters/new" className="btn btnMisto mb-5">
            <i className="bi bi-plus-circle"></i> Nuevo centro médico
        </Link>

        <div className="row">
            {medicalCenters.map(medicalCenter => (
                <div key={medicalCenter._id} className="col-6 mb-4">

                    <div className="card mb-3 shadow-sm h-100" style={{ maxWidth: "450px" }}>
                        <div className="row g-0">

                            <div className="col-md-8">
                                <div className="card-body">

                                    <h5 className="card-title text-indigo">{medicalCenter.nombre}</h5>
                                    <h6 className="card-subtitle text-muted mb-2">{medicalCenter.ubicacion}</h6>

                                    <p className="card-text">{medicalCenter.descripcion}</p>

                                    <ul className="list-unstyled mb-3">
                                        {medicalCenter.telefono && (
                                            <li><strong>Teléfono:</strong> {medicalCenter.telefono}</li>
                                        )}
                                        {medicalCenter.email && (
                                            <li><strong>Email:</strong> {medicalCenter.email}</li>
                                        )}
                                        {medicalCenter.url && (
                                            <li>
                                                <strong>Web:</strong>{" "}
                                                <a href={medicalCenter.url} target="_blank" className="text-indigo">
                                                    {medicalCenter.url}
                                                </a>
                                            </li>
                                        )}
                                    </ul>

                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            ))}
        </div>
    </div>
);
}