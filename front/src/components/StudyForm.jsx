export default function StudyForm({
    mode = "create",
    nombre,
    descripcion,
    fecha,
    paciente,
    specialityId,
    specialities,
    error,
    archivo,
    onSubmit,
    onNombreChange,
    onDescripcionChange,
    onFechaChange,
    onPacienteChange,
    onSpecialityChange,
    onArchivoChange
}) {

    const isEdit = mode === "edit";

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow-sm">
                        <div className="card-body">

                            {/* Titulo dinámico */}
                            <h2 className="mb-4 text-center text-indigo">
                                {isEdit ? "Editar estudio" : "Nuevo estudio"}
                            </h2>

                            {error && (
                                <div className="alert alert-danger">{error}</div>
                            )}

                            <form onSubmit={onSubmit}>

                                <div className="mb-3">
                                    <label className="form-label">Nombre</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={nombre}
                                        onChange={onNombreChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Descripción</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={descripcion}
                                        onChange={onDescripcionChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Especialidad</label>
                                    <select
                                        className="form-control"
                                        value={specialityId}
                                        onChange={onSpecialityChange}
                                    >
                                        <option value="">Seleccione especialidad</option>
                                        {specialities.map(sp => (
                                            <option key={sp._id} value={sp._id}>
                                                {sp.nombre}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Archivo</label>
                                    {/* <input
                                        type="file"
                                        className="form-control"
                                        onChange={(e) => onArchivoChange(e.target.files[0])}
                                    /> */}


                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="URL del archivo"
                                        value={archivo}
                                        onChange={(e) => onArchivoChange(e.target.value)}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Fecha</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={fecha}
                                        onChange={onFechaChange}
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Paciente</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={paciente}
                                        onChange={onPacienteChange}
                                    />
                                </div>

                                <button className="btn btnMisto fw-bold w-100" type="submit">
                                    {isEdit ? "Guardar cambios" : "Crear estudio"}
                                </button>

                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}