export default function StudyCard({ study }) {
    return (
        <div className="col-6 mb-4">
            <div className="card mb-3 shadow-sm h-100" style={{ maxWidth: "450px" }}>
                <div className="row g-0">
                        <div className="card-body">
                            <h5 className="card-title text-indigo">{study.nombre}</h5>
                            <h6 className="card-subtitle text-muted mb-2">{study.especialidad}</h6>
                            <p className="card-text">{study.descripcion}</p>

                            <ul className="list-unstyled mb-3">
                                <li><strong className="text-indigo">Paciente:</strong> {study.paciente}</li>
                            </ul>

                            <a href={`/studies/${study._id}`} className="btn btn-sm btnMistoLine">
                                Más info
                            </a>
                        </div>
                </div>
            </div>
        </div>
    );
}