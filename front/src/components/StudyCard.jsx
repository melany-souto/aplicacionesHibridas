export default function StudyCard({ study }) {
    return (
        <div className="col-6 mb-4">
            <div className="card mb-3 shadow-sm h-100" style={{ maxWidth: "450px" }}>
                <div className="row g-0">
                    {/* <div className="col-md-4">
                        <img
                            src={`/${study.imagen}`}
                            className="img-fluid rounded-start p-3"
                            style={{ maxHeight: "150px" }}
                            alt={study.especialidad}
                        />
                    </div> */}

                    {/* <div className="col-md-8"> */}
                        <div className="card-body">
                            <h5 className="card-title">{study.nombre}</h5>
                            <h6 className="card-subtitle text-muted mb-2">{study.especialidad}</h6>
                            <p className="card-text">{study.descripcion}</p>

                            <ul className="list-unstyled mb-3">
                                <li><strong>Paciente:</strong> {study.paciente}</li>
                            </ul>

                            <a href={study.archivo} target="_blank" className="btn btn-sm btn-primary me-2">
                                Ver archivo
                            </a>

                            <a href={`/studies/${study._id}`} className="btn btn-sm btn-outline-warning">
                                Más info
                            </a>
                        </div>
                    {/* </div> */}
                </div>
            </div>
        </div>
    );
}