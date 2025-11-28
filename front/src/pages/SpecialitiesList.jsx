import { Link } from "react-router-dom"
import { useSpecialities } from "../../hooks/useSpecialities"

export default function SpecialityList() {
    const { specialities, loading, error } = useSpecialities()

    if (loading) return <p>Cargando especialidades...</p>
    if (error) return <p className="text-danger">{error}</p>

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h1>Listado de especialidades</h1>

                <Link to="/specialities/new" className="btn btn-primary">
                    <i className="bi bi-plus-circle"></i> Nueva especialidad
                </Link>
            </div>

            {specialities.length === 0 ? (
                <div className="alert alert-info text-center">
                    No hay especialidades registradas.
                </div>
            ) : (
                <table className="table table-striped table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th>#</th>
                            <th>Nombre</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        {specialities.map((speciality, index) => (
                            <tr key={speciality._id}>
                                <td>{index + 1}</td>

                                {/* CAMPO CORRECTO */}
                                <td>{speciality.nombre}</td>

                                <td style={{ width: "200px" }}>
                                    <Link
                                        to={`/specialities/edit/${speciality._id}`}
                                        className="btn btn-sm btn-warning me-2"
                                    >
                                        <i className="bi bi-pencil-square"></i>
                                    </Link>

                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleDelete(speciality._id)}
                                    >
                                        <i className="bi bi-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}